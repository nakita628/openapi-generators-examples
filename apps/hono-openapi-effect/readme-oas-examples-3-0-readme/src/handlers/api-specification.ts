import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-readme-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spec: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'OpenAPI/Swagger file. We accept JSON or YAML.',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spec: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'OpenAPI/Swagger file. We accept JSON or YAML.',
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
