import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const logoutHandler = new Hono().post(
  '/logout',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ scope: Schema.optionalKey(Schema.Literals(['global', 'local', 'others'])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
