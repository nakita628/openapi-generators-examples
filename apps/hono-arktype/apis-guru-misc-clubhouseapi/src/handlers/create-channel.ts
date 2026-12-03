import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createChannelHandler = new Hono().post(
  '/create_channel',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
