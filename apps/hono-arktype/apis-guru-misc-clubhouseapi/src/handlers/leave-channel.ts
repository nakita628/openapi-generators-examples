import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const leaveChannelHandler = new Hono().post(
  '/leave_channel',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
