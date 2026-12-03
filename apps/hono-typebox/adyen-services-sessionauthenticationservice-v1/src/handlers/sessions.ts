import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthenticationSessionRequestSchema } from '../components'

export const sessionsHandler = new Hono().post(
  '/sessions',
  tbValidator('json', AuthenticationSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
