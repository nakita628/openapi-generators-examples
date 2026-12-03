import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inviteToAppHandler = new Hono().post(
  '/invite_to_app',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
