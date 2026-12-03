import { Hono } from 'hono'
import {
  getSearchHandler,
  postSearchDocumentsReindexHandler,
  getSearchDocumentsReindexStatusHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search',
    getSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/documents/reindex',
    postSearchDocumentsReindexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/documents/reindex/status',
    getSearchDocumentsReindexStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
