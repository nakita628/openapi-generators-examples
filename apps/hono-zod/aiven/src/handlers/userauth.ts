import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UserAuthRequestBodySchema, UserAuthLoginOptionsRequestBodySchema } from '../components'

export const userauthHandler = new Hono()
  .post('/userauth', sValidator('json', UserAuthRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/userauth/login_options',
    sValidator('json', UserAuthLoginOptionsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
