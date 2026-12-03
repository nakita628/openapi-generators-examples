import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getClubsForTopicHandler = new Hono().post(
  '/get_clubs_for_topic',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
