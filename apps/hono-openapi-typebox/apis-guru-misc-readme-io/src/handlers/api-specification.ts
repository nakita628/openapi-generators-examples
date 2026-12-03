import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      description: 'Get API specification metadata',
      operationId: 'getAPISpecification',
      responses: {
        '200': {
          description: 'Successfully retrieved API specification metadata.',
          headers: { Link: { $ref: '#/components/headers/link' } },
        },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-specification',
    describeRoute({
      description:
        'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/guides/docs/automatically-sync-api-specification-with-github',
      operationId: 'uploadAPISpecification',
      responses: {
        '201': { description: 'The API specification successfully imported' },
        '400': { description: 'There was a validation error during import' },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ spec: Type.Optional(Type.String({ description: 'OpenAPI/Swagger file' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-specification/:id',
    describeRoute({
      description: 'Update an API specification in ReadMe',
      operationId: 'updateAPISpecification',
      responses: {
        '200': { description: 'The API specification was updated' },
        '400': { description: 'There was a validation error during import' },
        '404': { description: 'There is no API specification with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ spec: Type.Optional(Type.String({ description: 'OpenAPI/Swagger file' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-specification/:id',
    describeRoute({
      description: 'Delete an API specification in ReadMe',
      operationId: 'deleteAPISpecification',
      responses: {
        '204': { description: 'The API specification was deleted' },
        '404': { description: 'There is no API specification with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
