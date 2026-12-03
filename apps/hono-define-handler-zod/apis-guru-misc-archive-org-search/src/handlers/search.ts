import { Hono } from 'hono'
import {
  getSearchV1FieldsHandler,
  getSearchV1OrganicHandler,
  getSearchV1ScrapeHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    getSearchV1FieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/v1/organic',
    getSearchV1OrganicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/v1/scrape',
    getSearchV1ScrapeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
