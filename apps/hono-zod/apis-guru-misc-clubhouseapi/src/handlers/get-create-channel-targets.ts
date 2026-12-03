import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getCreateChannelTargetsHandler = new Hono().post(
  '/get_create_channel_targets',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
