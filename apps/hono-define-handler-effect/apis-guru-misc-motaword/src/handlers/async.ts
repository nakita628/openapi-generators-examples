import { Hono } from 'hono'
import { getAsyncDownloadHandler } from '../routes'

export const asyncHandler = new Hono().get(
  '/async/download',
  getAsyncDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
