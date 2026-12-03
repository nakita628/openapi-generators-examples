import { Hono } from 'hono'
import {
  getBookCollectionHandler,
  getBookCollectionSearchHandler,
  postBookCollectionSearchHandler,
} from '../routes'

export const bookCollectionHandler = new Hono()
  .get(
    '/bookCollection',
    getBookCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookCollection/search',
    getBookCollectionSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookCollection/search',
    postBookCollectionSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
