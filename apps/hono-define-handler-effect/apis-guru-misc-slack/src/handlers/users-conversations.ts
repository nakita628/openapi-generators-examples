import { Hono } from 'hono'
import { getUsersConversationsHandler } from '../routes'

export const usersConversationsHandler = new Hono().get(
  '/users.conversations',
  getUsersConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
