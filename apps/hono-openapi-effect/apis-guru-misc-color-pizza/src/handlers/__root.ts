import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  colors: Schema.optionalKey(Schema.Array(ColorSchema)),
                  paletteTitle: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'NOT FOUND',
      },
    },
    summary: 'Get all colors of the default color name list',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        list: Schema.optionalKey(PossibleListsSchema),
        values: Schema.optionalKey(Schema.String),
        noduplicates: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
