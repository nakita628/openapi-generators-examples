import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateMobileAuthorizationCodeRequestSchema } from '../components'

export const mobileHandler = new Hono().post(
  '/mobile/authorization-code',
  tbValidator('json', CreateMobileAuthorizationCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
