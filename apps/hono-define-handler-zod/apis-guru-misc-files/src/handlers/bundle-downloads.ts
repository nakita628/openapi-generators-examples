import { Hono } from 'hono'
import { getBundleDownloadsHandler } from '../routes'

export const bundleDownloadsHandler = new Hono().get(
  '/bundle_downloads',
  getBundleDownloadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
