import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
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
      Schema.Struct({ name: Schema.String, list: Schema.optionalKey(PossibleListsSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
