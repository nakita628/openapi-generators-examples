import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LogoutRequestSchema } from '../components'

export const logoutHandler = new Hono().post(
  '/logout',
  tbValidator('json', LogoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
