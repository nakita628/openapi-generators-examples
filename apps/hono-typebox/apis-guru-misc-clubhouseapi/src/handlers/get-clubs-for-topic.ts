import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getClubsForTopicHandler = new Hono().post(
  '/get_clubs_for_topic',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
