import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sessionHandler = new Hono()
  .get(
    '/session',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/session', (c) => { throw new Error('Not implemented') })
