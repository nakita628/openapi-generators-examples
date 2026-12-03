import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const joinChannelHandler = new Hono().post(
  '/join_channel',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
