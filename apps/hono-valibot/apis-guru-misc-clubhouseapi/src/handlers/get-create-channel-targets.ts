import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getCreateChannelTargetsHandler = new Hono().post(
  '/get_create_channel_targets',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
