import { Hono } from 'hono'
import {
  getChangesHandler,
  getChangesStartPageTokenHandler,
  postChangesWatchHandler,
} from '../routes'

export const changesHandler = new Hono()
  .get(
    '/changes',
    getChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/changes/startPageToken',
    getChangesStartPageTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/changes/watch',
    postChangesWatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
