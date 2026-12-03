import { Hono } from 'hono'
import { getSharedItemsAppItemsHandler } from '../routes'

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  getSharedItemsAppItemsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
