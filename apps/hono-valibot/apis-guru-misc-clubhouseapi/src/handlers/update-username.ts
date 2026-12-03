import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const updateUsernameHandler = new Hono().post(
  '/update_username',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
