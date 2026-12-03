import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const badgeHandler = new Hono().get(
  '/badge',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
