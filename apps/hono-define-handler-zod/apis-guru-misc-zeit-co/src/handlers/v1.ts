import { Hono } from 'hono'
import {
  getV1IntegrationsWebhooksHandler,
  postV1IntegrationsWebhooksHandler,
  deleteV1IntegrationsWebhooksIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/integrations/webhooks',
    getV1IntegrationsWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/integrations/webhooks',
    postV1IntegrationsWebhooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    deleteV1IntegrationsWebhooksIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
