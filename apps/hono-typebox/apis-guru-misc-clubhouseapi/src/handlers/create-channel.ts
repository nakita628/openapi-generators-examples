import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const createChannelHandler = new Hono().post(
  '/create_channel',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
