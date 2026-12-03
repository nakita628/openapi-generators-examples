import { Hono } from 'hono'
import {
  getWebhookEndpointsHandler,
  postWebhookEndpointsHandler,
  getWebhookEndpointsLagoIdHandler,
  putWebhookEndpointsLagoIdHandler,
  deleteWebhookEndpointsLagoIdHandler,
} from '../routes'

export const webhookEndpointsHandler = new Hono()
  .get(
    '/webhook_endpoints',
    getWebhookEndpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook_endpoints',
    postWebhookEndpointsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook_endpoints/:lago_id',
    getWebhookEndpointsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhook_endpoints/:lago_id',
    putWebhookEndpointsLagoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook_endpoints/:lago_id',
    deleteWebhookEndpointsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
