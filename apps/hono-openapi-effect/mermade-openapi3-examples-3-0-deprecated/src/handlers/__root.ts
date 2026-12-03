import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({ deprecated: true, responses: { '200': { description: 'OK' } } }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        test: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
