import { Hono } from 'hono'
import { getSearchMessagesHandler } from '../routes'

export const searchMessagesHandler = new Hono().get(
  '/search.messages',
  getSearchMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
