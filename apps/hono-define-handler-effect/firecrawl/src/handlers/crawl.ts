import { Hono } from 'hono'
import {
  getCrawlIdHandler,
  deleteCrawlIdHandler,
  getCrawlIdErrorsHandler,
  postCrawlHandler,
  postCrawlParamsPreviewHandler,
  getCrawlActiveHandler,
} from '../routes'

export const crawlHandler = new Hono()
  .get(
    '/crawl/:id',
    getCrawlIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crawl/:id',
    deleteCrawlIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crawl/:id/errors',
    getCrawlIdErrorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crawl',
    postCrawlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crawl/params-preview',
    postCrawlParamsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crawl/active',
    getCrawlActiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
