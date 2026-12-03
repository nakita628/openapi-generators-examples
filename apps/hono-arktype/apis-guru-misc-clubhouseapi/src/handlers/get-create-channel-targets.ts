import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getCreateChannelTargetsHandler = new Hono().post(
  '/get_create_channel_targets',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
