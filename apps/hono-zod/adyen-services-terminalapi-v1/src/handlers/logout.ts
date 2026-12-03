import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LogoutRequestSchema } from '../components'

export const logoutHandler = new Hono().post(
  '/logout',
  sValidator('json', LogoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
