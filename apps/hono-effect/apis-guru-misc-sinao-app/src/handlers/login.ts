import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const loginHandler = new Hono().post(
  '/login',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
        password: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
