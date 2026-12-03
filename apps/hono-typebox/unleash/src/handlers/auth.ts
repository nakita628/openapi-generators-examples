import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

export const authHandler = new Hono()
  .post('/auth/simple/login', tbValidator('json', LoginSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/reset/validate', (c) => { throw new Error('Not implemented') })
  .post('/auth/reset/password', tbValidator('json', ChangePasswordSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset/validate-password',
    tbValidator('json', ValidatePasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/reset/password-email', tbValidator('json', EmailSchemaSchema), (c) => { throw new Error('Not implemented') })
