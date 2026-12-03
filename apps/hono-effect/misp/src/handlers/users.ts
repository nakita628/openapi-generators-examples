import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserIdSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: UserIdSchema, firstTimeReset: Schema.Literals(['0', '1']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/totp_delete/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
