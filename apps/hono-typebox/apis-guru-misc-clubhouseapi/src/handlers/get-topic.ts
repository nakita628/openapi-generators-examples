import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getTopicHandler = new Hono().post(
  '/get_topic',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
