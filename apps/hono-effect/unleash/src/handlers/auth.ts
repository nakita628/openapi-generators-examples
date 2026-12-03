import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/simple/login',
    sValidator('json', Schema.toStandardSchemaV1(LoginSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/reset/validate', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset/password',
    sValidator('json', Schema.toStandardSchemaV1(ChangePasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/validate-password',
    sValidator('json', Schema.toStandardSchemaV1(ValidatePasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/password-email',
    sValidator('json', Schema.toStandardSchemaV1(EmailSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
