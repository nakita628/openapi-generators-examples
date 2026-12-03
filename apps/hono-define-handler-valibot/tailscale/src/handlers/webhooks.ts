import { Hono } from 'hono'
import {
  getWebhooksEndpointIdHandler,
  deleteWebhooksEndpointIdHandler,
  patchWebhooksEndpointIdHandler,
  postWebhooksEndpointIdTestHandler,
  postWebhooksEndpointIdRotateHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:endpointId',
    getWebhooksEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:endpointId',
    deleteWebhooksEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:endpointId',
    patchWebhooksEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:endpointId/test',
    postWebhooksEndpointIdTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:endpointId/rotate',
    postWebhooksEndpointIdRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
