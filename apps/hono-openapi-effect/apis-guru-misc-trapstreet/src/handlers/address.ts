import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const addressHandler = new Hono().get(
  '/:address',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  description: Schema.optionalKey(Schema.String),
                  trap: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
