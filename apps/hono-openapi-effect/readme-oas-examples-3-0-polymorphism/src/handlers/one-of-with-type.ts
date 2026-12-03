import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  describeRoute({
    summary: 'One Of With Type',
    description:
      "OneOf's with a top level type parameter should not render that type outside of their options",
    responses: { '204': { description: 'Provides no response body' } },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        event: Schema.optionalKey(
          Schema.Union([
            Schema.Unknown.annotate({ description: 'oneof one' }),
            Schema.Unknown.annotate({ description: 'oneof two' }),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
