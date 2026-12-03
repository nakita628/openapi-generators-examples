import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const postHandler = new Hono().post(
  '/post',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator(
    'cookie',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        foo: Schema.optionalKey(Schema.String),
        bar: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
