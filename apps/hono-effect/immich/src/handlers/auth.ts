import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AuthCodeCreateDtoSchema,
  AuthCodeExchangeDtoSchema,
  ChangePasswordDtoSchema,
  LoginCredentialDtoSchema,
  PinCodeChangeDtoSchema,
  PinCodeResetDtoSchema,
  PinCodeSetupDtoSchema,
  SessionUnlockDtoSchema,
  SignUpDtoSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/admin-sign-up',
    sValidator('json', Schema.toStandardSchemaV1(SignUpDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/change-password',
    sValidator('json', Schema.toStandardSchemaV1(ChangePasswordDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/code',
    sValidator('json', Schema.toStandardSchemaV1(AuthCodeCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/exchange',
    sValidator('json', Schema.toStandardSchemaV1(AuthCodeExchangeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login',
    sValidator('json', Schema.toStandardSchemaV1(LoginCredentialDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .put(
    '/auth/pin-code',
    sValidator('json', Schema.toStandardSchemaV1(PinCodeChangeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/pin-code',
    sValidator('json', Schema.toStandardSchemaV1(PinCodeSetupDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/pin-code',
    sValidator('json', Schema.toStandardSchemaV1(PinCodeResetDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/session/lock', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/session/unlock',
    sValidator('json', Schema.toStandardSchemaV1(SessionUnlockDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/status', (c) => { throw new Error('Not implemented') })
  .post('/auth/validateToken', (c) => { throw new Error('Not implemented') })
