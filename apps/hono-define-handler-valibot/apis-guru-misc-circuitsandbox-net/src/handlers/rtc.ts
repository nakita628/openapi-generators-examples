import { Hono } from 'hono'
import { getRtcSessionsHandler } from '../routes'

export const rtcHandler = new Hono().get(
  '/rtc/sessions',
  getRtcSessionsHandler(async (c) => { throw new Error('Not implemented') }),
)
