import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inviteFromWaitlistHandler = new Hono().post(
  '/invite_from_waitlist',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
