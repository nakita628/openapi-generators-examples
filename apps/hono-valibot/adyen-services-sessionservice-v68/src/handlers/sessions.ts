import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateSessionRequestSchema } from '../components'

export const sessionsHandler = new Hono().post(
  '/sessions',
  sValidator('json', CreateSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
