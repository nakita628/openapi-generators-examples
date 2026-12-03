import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inviteFromWaitlistHandler = new Hono().post(
  '/invite_from_waitlist',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
