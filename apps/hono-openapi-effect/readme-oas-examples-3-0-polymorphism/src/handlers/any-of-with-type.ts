import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  describeRoute({
    summary: 'anyOf With Type',
    description:
      "AnyOf's with a top level type parameter should not render that type outside of their options",
    responses: { '204': { description: 'Provides no response body' } },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ event: Schema.optionalKey(Schema.Union([Schema.String, Schema.String])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
