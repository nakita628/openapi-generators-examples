import { Hono } from 'hono'
import { postCheckWaitlistStatusHandler } from '../routes'

export const checkWaitlistStatusHandler = new Hono().post(
  '/check_waitlist_status',
  postCheckWaitlistStatusHandler(async (c) => { throw new Error('Not implemented') }),
)
