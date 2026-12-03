import { Hono } from 'hono'
import { getQrCodeAnalyticsHandler } from '../routes'

export const qrCodeAnalyticsHandler = new Hono().get(
  '/qr_code_analytics',
  getQrCodeAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
