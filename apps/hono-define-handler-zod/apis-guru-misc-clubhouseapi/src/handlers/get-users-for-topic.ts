import { Hono } from 'hono'
import { getGetUsersForTopicHandler } from '../routes'

export const getUsersForTopicHandler = new Hono().get(
  '/get_users_for_topic',
  getGetUsersForTopicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
