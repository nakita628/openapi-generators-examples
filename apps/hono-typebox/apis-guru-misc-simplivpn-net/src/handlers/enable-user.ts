import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EnableUserSchema } from '../components'

export const enableUserHandler = new Hono().post(
  '/enable-user',
  tbValidator('json', EnableUserSchema),
  (c) => { throw new Error('Not implemented') },
)
