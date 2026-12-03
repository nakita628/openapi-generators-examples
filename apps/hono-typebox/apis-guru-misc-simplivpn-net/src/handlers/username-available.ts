import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EnableUserSchema } from '../components'

export const usernameAvailableHandler = new Hono().post(
  '/username-available',
  tbValidator('json', EnableUserSchema),
  (c) => { throw new Error('Not implemented') },
)
