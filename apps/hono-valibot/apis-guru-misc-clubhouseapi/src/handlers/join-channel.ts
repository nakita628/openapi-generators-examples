import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const joinChannelHandler = new Hono().post(
  '/join_channel',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
