import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  describeRoute({
    tags: ['Library'],
    summary: 'Gets the library options info.',
    operationId: 'GetLibraryOptionsInfo',
    responses: {
      '200': {
        description: 'Library options info returned.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LibraryOptionsResultDtoSchema)),
          },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(LibraryOptionsResultDtoSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(LibraryOptionsResultDtoSchema)),
          },
        },
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        libraryContentType: Schema.optionalKey(CollectionTypeSchema),
        isNewLibrary: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
