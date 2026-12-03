import { Hono } from 'hono'
import { getMessagingProfileMetricsHandler } from '../routes'

export const messagingProfileMetricsHandler = new Hono().get(
  '/messaging_profile_metrics',
  getMessagingProfileMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
