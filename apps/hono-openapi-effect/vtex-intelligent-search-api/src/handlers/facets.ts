import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { FacetsSchema } from '../components'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  describeRoute({
    description: 'Lists the possible facets for a given query',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(FacetsSchema)) },
        },
        description: 'List of facets for the given query.',
      },
    },
    summary: 'Get list of the possible facets for a given query',
    tags: ['Product List Page'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        facets: Schema.NullOr(Schema.String).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('/')),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
        hideUnavailableItems: Schema.String.check(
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
