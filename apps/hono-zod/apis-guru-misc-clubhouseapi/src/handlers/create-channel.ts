import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createChannelHandler = new Hono().post(
  '/create_channel',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
