import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSPECFILEEMPTYSchema,
  ErrorSPECIDDUPLICATESchema,
  ErrorSPECIDINVALIDSchema,
  ErrorSPECINVALIDSchema,
  ErrorSPECINVALIDSCHEMASchema,
  ErrorSPECVERSIONNOTFOUNDSchema,
  AuthForbiddenResponse,
  AuthUnauthorizedResponse,
  ErrorSPECIDINVALIDResponse,
  ErrorSPECNOTFOUNDResponse,
  ErrorSPECTIMEOUTResponse,
  ErrorVERSIONEMPTYResponse,
  ErrorVERSIONNOTFOUNDResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiSpecificationHandler = new Hono()
  .get(
    '/api-specification',
    describeRoute({
      operationId: 'getAPISpecification',
      summary: 'Get metadata',
      description: 'Get API specification metadata.',
      tags: ['API Specification'],
      responses: {
        '200': {
          description: 'Successfully retrieved API specification metadata.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
        '400': ErrorVERSIONEMPTYResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorVERSIONNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-specification',
    describeRoute({
      operationId: 'uploadAPISpecification',
      summary: 'Upload specification',
      description:
        'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/main/docs/rdme.',
      tags: ['API Specification'],
      responses: {
        '201': { description: 'The API specification was successfully uploaded.' },
        '400': {
          description: 'There was a validation error during upload.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ErrorSPECFILEEMPTYSchema,
                    ErrorSPECINVALIDSchema,
                    ErrorSPECINVALIDSCHEMASchema,
                    ErrorSPECVERSIONNOTFOUNDSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '408': ErrorSPECTIMEOUTResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          spec: Type.Optional(
            Type.String({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-specification/:id',
    describeRoute({
      operationId: 'updateAPISpecification',
      summary: 'Update specification',
      description: 'Update an API specification in ReadMe.',
      tags: ['API Specification'],
      responses: {
        '200': { description: 'The API specification was updated.' },
        '400': {
          description: 'There was a validation error during upload.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ErrorSPECFILEEMPTYSchema,
                    ErrorSPECIDDUPLICATESchema,
                    ErrorSPECIDINVALIDSchema,
                    ErrorSPECINVALIDSchema,
                    ErrorSPECINVALIDSCHEMASchema,
                    ErrorSPECVERSIONNOTFOUNDSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': { description: 'There is no API specification with that ID.' },
        '408': ErrorSPECTIMEOUTResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          spec: Type.Optional(
            Type.String({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-specification/:id',
    describeRoute({
      operationId: 'deleteAPISpecification',
      summary: 'Delete specification',
      description: 'Delete an API specification in ReadMe.',
      tags: ['API Specification'],
      responses: {
        '204': { description: 'The API specification was deleted.' },
        '400': ErrorSPECIDINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorSPECNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
