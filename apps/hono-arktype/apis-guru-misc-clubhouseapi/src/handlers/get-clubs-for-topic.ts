import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getClubsForTopicHandler = new Hono().post(
  '/get_clubs_for_topic',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
