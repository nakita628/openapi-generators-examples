import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/auth/admin-sign-up', tbValidator('json', SignUpDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/change-password', tbValidator('json', ChangePasswordDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/code', tbValidator('json', AuthCodeCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/exchange', tbValidator('json', AuthCodeExchangeDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/login', tbValidator('json', LoginCredentialDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .put('/auth/pin-code', tbValidator('json', PinCodeChangeDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/pin-code', tbValidator('json', PinCodeSetupDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/pin-code', tbValidator('json', PinCodeResetDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/session/lock', (c) => { throw new Error('Not implemented') })
  .post('/auth/session/unlock', tbValidator('json', SessionUnlockDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/status', (c) => { throw new Error('Not implemented') })
  .post('/auth/validateToken', (c) => { throw new Error('Not implemented') })
