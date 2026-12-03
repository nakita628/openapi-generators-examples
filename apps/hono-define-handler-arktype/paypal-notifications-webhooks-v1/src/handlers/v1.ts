import { Hono } from 'hono'
import {
  getV1NotificationsWebhooksHandler,
  postV1NotificationsWebhooksHandler,
  getV1NotificationsWebhooksWebhookIdHandler,
  deleteV1NotificationsWebhooksWebhookIdHandler,
  patchV1NotificationsWebhooksWebhookIdHandler,
  getV1NotificationsWebhooksWebhookIdEventTypesHandler,
  getV1NotificationsWebhooksLookupHandler,
  postV1NotificationsWebhooksLookupHandler,
  getV1NotificationsWebhooksLookupWebhookLookupIdHandler,
  deleteV1NotificationsWebhooksLookupWebhookLookupIdHandler,
  postV1NotificationsVerifyWebhookSignatureHandler,
  getV1NotificationsWebhooksEventTypesHandler,
  getV1NotificationsWebhooksEventsHandler,
  getV1NotificationsWebhooksEventsEventIdHandler,
  postV1NotificationsWebhooksEventsEventIdResendHandler,
  postV1NotificationsSimulateEventHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/notifications/webhooks',
    getV1NotificationsWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/webhooks',
    postV1NotificationsWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    getV1NotificationsWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    deleteV1NotificationsWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    patchV1NotificationsWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    getV1NotificationsWebhooksWebhookIdEventTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks-lookup',
    getV1NotificationsWebhooksLookupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/webhooks-lookup',
    postV1NotificationsWebhooksLookupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    getV1NotificationsWebhooksLookupWebhookLookupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    deleteV1NotificationsWebhooksLookupWebhookLookupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/verify-webhook-signature',
    postV1NotificationsVerifyWebhookSignatureHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks-event-types',
    getV1NotificationsWebhooksEventTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks-events',
    getV1NotificationsWebhooksEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    getV1NotificationsWebhooksEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    postV1NotificationsWebhooksEventsEventIdResendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/notifications/simulate-event',
    postV1NotificationsSimulateEventHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
