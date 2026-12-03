import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateSessionRequestSchema } from '../components'

export const sessionsHandler = new Hono().post(
  '/sessions',
  tbValidator('json', CreateSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
