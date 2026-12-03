import { Hono } from 'hono'
import {
  getEventsSandboxesSandboxIDHandler,
  getEventsSandboxesHandler,
  getEventsWebhooksHandler,
  postEventsWebhooksHandler,
  getEventsWebhooksWebhookIDHandler,
  deleteEventsWebhooksWebhookIDHandler,
  patchEventsWebhooksWebhookIDHandler,
  getEventsWebhooksWebhookIDDeliveriesHandler,
  getEventsWebhooksWebhookIDStatsHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/sandboxes/:sandboxID',
    getEventsSandboxesSandboxIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/sandboxes',
    getEventsSandboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/webhooks',
    getEventsWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/webhooks',
    postEventsWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/webhooks/:webhookID',
    getEventsWebhooksWebhookIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/webhooks/:webhookID',
    deleteEventsWebhooksWebhookIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/webhooks/:webhookID',
    patchEventsWebhooksWebhookIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/webhooks/:webhookID/deliveries',
    getEventsWebhooksWebhookIDDeliveriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/webhooks/:webhookID/stats',
    getEventsWebhooksWebhookIDStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
