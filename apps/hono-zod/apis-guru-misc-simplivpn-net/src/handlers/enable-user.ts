import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EnableUserSchema } from '../components'

export const enableUserHandler = new Hono().post(
  '/enable-user',
  sValidator('json', EnableUserSchema),
  (c) => { throw new Error('Not implemented') },
)
