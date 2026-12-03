import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const webhooksHandler = new Hono().post(
  '/myWebhook',
  describeRoute({}),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        int: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThan(100)),
        ),
        none: Schema.optionalKey(Schema.Null),
        arr: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        either: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
