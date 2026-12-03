import { Hono } from 'hono'
import { getSearchCategoriesHandler, getSearchChannelsHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/categories',
    getSearchCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/channels',
    getSearchChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
