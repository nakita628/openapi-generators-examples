import { Hono } from 'hono'
import { getDirectoryItemsJsonHandler } from '../routes'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  getDirectoryItemsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
