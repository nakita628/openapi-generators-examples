import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inviteFromWaitlistHandler = new Hono().post(
  '/invite_from_waitlist',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
