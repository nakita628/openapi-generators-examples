import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/auth/admin-sign-up', sValidator('json', SignUpDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/change-password', sValidator('json', ChangePasswordDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/code', sValidator('json', AuthCodeCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/exchange', sValidator('json', AuthCodeExchangeDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/login', sValidator('json', LoginCredentialDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .put('/auth/pin-code', sValidator('json', PinCodeChangeDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/pin-code', sValidator('json', PinCodeSetupDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/pin-code', sValidator('json', PinCodeResetDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/session/lock', (c) => { throw new Error('Not implemented') })
  .post('/auth/session/unlock', sValidator('json', SessionUnlockDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/status', (c) => { throw new Error('Not implemented') })
  .post('/auth/validateToken', (c) => { throw new Error('Not implemented') })
