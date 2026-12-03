import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserAuthRequestBodySchema, UserAuthLoginOptionsRequestBodySchema } from '../components'

export const userauthHandler = new Hono()
  .post('/userauth', tbValidator('json', UserAuthRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/userauth/login_options',
    tbValidator('json', UserAuthLoginOptionsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
