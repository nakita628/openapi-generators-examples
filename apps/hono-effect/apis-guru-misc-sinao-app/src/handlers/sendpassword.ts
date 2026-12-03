import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
