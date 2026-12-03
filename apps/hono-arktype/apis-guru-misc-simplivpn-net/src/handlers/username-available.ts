import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EnableUserSchema } from '../components'

export const usernameAvailableHandler = new Hono().post(
  '/username-available',
  sValidator('json', EnableUserSchema),
  (c) => { throw new Error('Not implemented') },
)
