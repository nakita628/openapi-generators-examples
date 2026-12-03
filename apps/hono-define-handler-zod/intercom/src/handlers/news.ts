import { Hono } from 'hono'
import {
  getNewsNewsItemsHandler,
  postNewsNewsItemsHandler,
  getNewsNewsItemsNewsItemIdHandler,
  putNewsNewsItemsNewsItemIdHandler,
  deleteNewsNewsItemsNewsItemIdHandler,
  getNewsNewsfeedsNewsfeedIdItemsHandler,
  getNewsNewsfeedsHandler,
  getNewsNewsfeedsNewsfeedIdHandler,
} from '../routes'

export const newsHandler = new Hono()
  .get(
    '/news/news_items',
    getNewsNewsItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/news/news_items',
    postNewsNewsItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/news/news_items/:news_item_id',
    getNewsNewsItemsNewsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/news/news_items/:news_item_id',
    putNewsNewsItemsNewsItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/news/news_items/:news_item_id',
    deleteNewsNewsItemsNewsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/news/newsfeeds/:newsfeed_id/items',
    getNewsNewsfeedsNewsfeedIdItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/news/newsfeeds',
    getNewsNewsfeedsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/news/newsfeeds/:newsfeed_id',
    getNewsNewsfeedsNewsfeedIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
