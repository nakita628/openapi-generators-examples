import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        defaults: Schema.optionalKey(
          Schema.Struct({
            body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            method: Schema.optionalKey(
              Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            ),
            path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\//))),
          }),
        ),
        requests: Schema.Array(
          Schema.Struct({
            body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            method: Schema.optionalKey(
              Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            ),
            path: Schema.String.check(Schema.isPattern(/^\//)),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
