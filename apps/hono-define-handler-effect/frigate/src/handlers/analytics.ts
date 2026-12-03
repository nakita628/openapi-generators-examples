import { Hono } from 'hono'
import { getAnalyticsPreviewHandler } from '../routes'

export const analyticsHandler = new Hono().get(
  '/analytics/preview',
  getAnalyticsPreviewHandler(async (c) => { throw new Error('Not implemented') }),
)
