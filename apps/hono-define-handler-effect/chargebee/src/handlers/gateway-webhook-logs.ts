import { Hono } from 'hono'
import {
  getGatewayWebhookLogsGatewayWebhookLogWebhookIdHandler,
  getGatewayWebhookLogsHandler,
} from '../routes'

export const gatewayWebhookLogsHandler = new Hono()
  .get(
    '/gateway_webhook_logs/:gateway-webhook-log-webhook-id',
    getGatewayWebhookLogsGatewayWebhookLogWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gateway_webhook_logs',
    getGatewayWebhookLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
