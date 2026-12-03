import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DisableUserSchema } from '../components'

export const disableUserHandler = new Hono().post(
  '/disable-user',
  tbValidator('json', DisableUserSchema),
  (c) => { throw new Error('Not implemented') },
)
