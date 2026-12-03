import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const leaveChannelHandler = new Hono().post(
  '/leave_channel',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
