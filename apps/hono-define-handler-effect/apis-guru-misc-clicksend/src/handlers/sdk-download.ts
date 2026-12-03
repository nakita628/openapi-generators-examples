import { Hono } from 'hono'
import { getSdkDownloadTypeHandler } from '../routes'

export const sdkDownloadHandler = new Hono().get(
  '/sdk-download/:type',
  getSdkDownloadTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
