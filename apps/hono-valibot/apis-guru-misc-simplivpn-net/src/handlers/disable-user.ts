import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DisableUserSchema } from '../components'

export const disableUserHandler = new Hono().post(
  '/disable-user',
  sValidator('json', DisableUserSchema),
  (c) => { throw new Error('Not implemented') },
)
