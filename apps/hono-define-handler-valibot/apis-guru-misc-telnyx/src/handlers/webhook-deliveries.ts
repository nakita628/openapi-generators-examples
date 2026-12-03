import { Hono } from 'hono'
import { getWebhookDeliveriesHandler, getWebhookDeliveriesIdHandler } from '../routes'

export const webhookDeliveriesHandler = new Hono()
  .get(
    '/webhook_deliveries',
    getWebhookDeliveriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_deliveries/:id',
    getWebhookDeliveriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
