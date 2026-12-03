import { Hono } from 'hono'
import { getSharedItemsWebLinksHandler } from '../routes'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  getSharedItemsWebLinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
