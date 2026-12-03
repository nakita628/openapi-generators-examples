import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  sValidator(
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
