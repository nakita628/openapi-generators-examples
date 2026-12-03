import { Hono } from 'hono'
import { postScanWifiHandler } from '../routes'

export const scanWifiHandler = new Hono().post(
  '/scan_wifi',
  postScanWifiHandler(async (c) => { throw new Error('Not implemented') }),
)
