import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inviteFromWaitlistHandler = new Hono().post(
  '/invite_from_waitlist',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
