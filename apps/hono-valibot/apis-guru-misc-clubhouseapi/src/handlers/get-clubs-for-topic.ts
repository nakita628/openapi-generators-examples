import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getClubsForTopicHandler = new Hono().post(
  '/get_clubs_for_topic',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
