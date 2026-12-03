import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spec: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'OpenAPI/Swagger file' }),
          ),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spec: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'OpenAPI/Swagger file' }),
          ),
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
