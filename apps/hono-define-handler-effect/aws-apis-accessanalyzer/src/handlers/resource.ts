import { Hono } from 'hono'
import { postResourceScanHandler } from '../routes'

export const resourceHandler = new Hono().post(
  '/resource/scan',
  postResourceScanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
