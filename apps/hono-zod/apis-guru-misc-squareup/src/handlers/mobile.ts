import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateMobileAuthorizationCodeRequestSchema } from '../components'

export const mobileHandler = new Hono().post(
  '/mobile/authorization-code',
  sValidator('json', CreateMobileAuthorizationCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
