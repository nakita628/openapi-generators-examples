import { Hono } from 'hono'
import {
  getV1CrawlQueryHandler,
  getV1ImagesQueryHandler,
  getV1NewsQueryHandler,
  getV1SearchQueryHandler,
  postV1SerpIndexHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/crawl/:query',
    getV1CrawlQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/images/:query',
    getV1ImagesQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/news/:query',
    getV1NewsQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/search/:query',
    getV1SearchQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/serp/',
    postV1SerpIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
