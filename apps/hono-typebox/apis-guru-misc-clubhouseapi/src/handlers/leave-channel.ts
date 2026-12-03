import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const leaveChannelHandler = new Hono().post(
  '/leave_channel',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
