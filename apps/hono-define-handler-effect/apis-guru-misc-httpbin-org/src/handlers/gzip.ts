import { Hono } from 'hono'
import { getGzipHandler } from '../routes'

export const gzipHandler = new Hono().get(
  '/gzip',
  getGzipHandler(async (c) => { throw new Error('Not implemented') }),
)
