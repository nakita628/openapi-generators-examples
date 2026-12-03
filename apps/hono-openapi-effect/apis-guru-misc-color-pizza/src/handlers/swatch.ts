import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const swatchHandler = new Hono().get(
  '/swatch/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'image/svg+xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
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
    summary: 'Generate a color swatch for any color',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ color: Schema.String, name: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
