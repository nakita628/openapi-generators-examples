import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getCreateChannelTargetsHandler = new Hono().post(
  '/get_create_channel_targets',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
