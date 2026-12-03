import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const leaveChannelHandler = new Hono().post(
  '/leave_channel',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
