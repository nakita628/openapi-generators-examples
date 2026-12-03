import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthenticationSessionRequestSchema } from '../components'

export const sessionsHandler = new Hono().post(
  '/sessions',
  sValidator('json', AuthenticationSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
