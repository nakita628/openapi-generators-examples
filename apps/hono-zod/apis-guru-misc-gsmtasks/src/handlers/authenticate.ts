import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthTokenSchema } from '../components'

export const authenticateHandler = new Hono().post(
  '/authenticate/',
  sValidator('json', AuthTokenSchema),
  sValidator('form', AuthTokenSchema),
  (c) => { throw new Error('Not implemented') },
)
