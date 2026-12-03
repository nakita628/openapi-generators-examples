import { Hono } from 'hono'
import { getWhatsappUsageAggregationsHandler } from '../routes'

export const whatsappUsageAggregationsHandler = new Hono().get(
  '/whatsapp_usage_aggregations',
  getWhatsappUsageAggregationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
