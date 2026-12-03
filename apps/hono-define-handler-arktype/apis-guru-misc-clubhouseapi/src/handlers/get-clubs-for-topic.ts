import { Hono } from 'hono'
import { postGetClubsForTopicHandler } from '../routes'

export const getClubsForTopicHandler = new Hono().post(
  '/get_clubs_for_topic',
  postGetClubsForTopicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
