import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const updateUsernameHandler = new Hono().post(
  '/update_username',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
