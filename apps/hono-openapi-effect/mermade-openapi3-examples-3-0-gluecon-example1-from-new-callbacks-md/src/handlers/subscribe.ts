import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  describeRoute({ responses: { '201': { description: 'Created subscription to webhook' } } }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
