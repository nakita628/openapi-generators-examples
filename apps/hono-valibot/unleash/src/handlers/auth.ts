import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

export const authHandler = new Hono()
  .post('/auth/simple/login', sValidator('json', LoginSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/reset/validate', (c) => { throw new Error('Not implemented') })
  .post('/auth/reset/password', sValidator('json', ChangePasswordSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/reset/validate-password',
    sValidator('json', ValidatePasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/reset/password-email', sValidator('json', EmailSchemaSchema), (c) => { throw new Error('Not implemented') })
