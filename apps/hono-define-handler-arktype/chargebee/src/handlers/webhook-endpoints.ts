import { Hono } from 'hono'
import {
  postWebhookEndpointsWebhookEndpointIdDeleteHandler,
  getWebhookEndpointsWebhookEndpointIdHandler,
  postWebhookEndpointsWebhookEndpointIdHandler,
  getWebhookEndpointsHandler,
  postWebhookEndpointsHandler,
} from '../routes'

export const webhookEndpointsHandler = new Hono()
  .post(
    '/webhook_endpoints/:webhook-endpoint-id/delete',
    postWebhookEndpointsWebhookEndpointIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_endpoints/:webhook-endpoint-id',
    getWebhookEndpointsWebhookEndpointIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_endpoints/:webhook-endpoint-id',
    postWebhookEndpointsWebhookEndpointIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_endpoints',
    getWebhookEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_endpoints',
    postWebhookEndpointsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
