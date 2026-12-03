import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { LibraryOptionsResultDtoSchema } from '../components'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  describeRoute({
    operationId: 'GetLibraryOptionsInfo',
    responses: {
      '200': {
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
        description: 'Library options info returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the library options info.',
    tags: ['Library'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        libraryContentType: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Library content type.' }),
        ),
        isNewLibrary: Schema.optionalKey(
          Schema.String.check(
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
            .annotate({ description: 'Whether this is a new library.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
