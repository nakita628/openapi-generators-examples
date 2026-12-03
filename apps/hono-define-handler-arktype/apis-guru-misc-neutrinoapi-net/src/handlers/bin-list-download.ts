import { Hono } from 'hono'
import { getBinListDownloadHandler } from '../routes'

export const binListDownloadHandler = new Hono().get(
  '/bin-list-download',
  getBinListDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
