import { Hono } from 'hono'
import {
  postScrapeHandler,
  postScrapeJobIdInteractHandler,
  deleteScrapeJobIdInteractHandler,
  getScrapeJobIdHandler,
} from '../routes'

export const scrapeHandler = new Hono()
  .post(
    '/scrape',
    postScrapeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scrape/:jobId/interact',
    postScrapeJobIdInteractHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scrape/:jobId/interact',
    deleteScrapeJobIdInteractHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scrape/:jobId',
    getScrapeJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
