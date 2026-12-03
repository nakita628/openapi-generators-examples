import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const joinChannelHandler = new Hono().post(
  '/join_channel',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
