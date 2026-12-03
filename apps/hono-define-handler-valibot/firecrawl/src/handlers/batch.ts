import { Hono } from 'hono'
import {
  postBatchScrapeHandler,
  getBatchScrapeIdHandler,
  deleteBatchScrapeIdHandler,
  getBatchScrapeIdErrorsHandler,
} from '../routes'

export const batchHandler = new Hono()
  .post(
    '/batch/scrape',
    postBatchScrapeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/batch/scrape/:id',
    getBatchScrapeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/batch/scrape/:id',
    deleteBatchScrapeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/batch/scrape/:id/errors',
    getBatchScrapeIdErrorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
