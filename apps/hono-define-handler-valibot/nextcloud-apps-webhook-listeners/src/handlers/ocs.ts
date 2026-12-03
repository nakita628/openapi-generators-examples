import { Hono } from 'hono'
import {
  getOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler,
  postOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler,
  getOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler,
  postOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler,
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler,
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    getOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    postOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    getOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    postOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/:appid',
    deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
