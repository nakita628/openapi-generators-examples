import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/reset-password', (c) => { throw new Error('Not implemented') })
