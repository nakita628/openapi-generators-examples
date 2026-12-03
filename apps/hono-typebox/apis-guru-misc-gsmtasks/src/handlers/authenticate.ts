import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthTokenSchema } from '../components'

export const authenticateHandler = new Hono().post(
  '/authenticate/',
  tbValidator('json', AuthTokenSchema),
  tbValidator('form', AuthTokenSchema),
  (c) => { throw new Error('Not implemented') },
)
