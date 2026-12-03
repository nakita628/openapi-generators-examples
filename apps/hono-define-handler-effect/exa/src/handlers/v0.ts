import { Hono } from 'hono'
import {
  getV0TeamsMeHandler,
  getV0WebsetsHandler,
  postV0WebsetsHandler,
  getV0WebsetsIdHandler,
  postV0WebsetsIdHandler,
  deleteV0WebsetsIdHandler,
  postV0WebsetsIdCancelHandler,
  postV0WebsetsWebsetSearchesHandler,
  getV0WebsetsWebsetSearchesIdHandler,
  postV0WebsetsWebsetSearchesIdCancelHandler,
  postV0WebsetsWebsetEnrichmentsHandler,
  getV0WebsetsWebsetEnrichmentsIdHandler,
  deleteV0WebsetsWebsetEnrichmentsIdHandler,
  patchV0WebsetsWebsetEnrichmentsIdHandler,
  postV0WebsetsWebsetEnrichmentsIdCancelHandler,
  getV0WebsetsWebsetItemsIdHandler,
  deleteV0WebsetsWebsetItemsIdHandler,
  getV0WebsetsWebsetItemsHandler,
  postV0WebsetsPreviewHandler,
  getV0MonitorsHandler,
  postV0MonitorsHandler,
  getV0MonitorsIdHandler,
  deleteV0MonitorsIdHandler,
  patchV0MonitorsIdHandler,
  getV0MonitorsMonitorRunsHandler,
  getV0MonitorsMonitorRunsIdHandler,
  getV0ImportsHandler,
  postV0ImportsHandler,
  getV0ImportsIdHandler,
  deleteV0ImportsIdHandler,
  patchV0ImportsIdHandler,
  getV0WebhooksHandler,
  postV0WebhooksHandler,
  getV0WebhooksIdHandler,
  deleteV0WebhooksIdHandler,
  patchV0WebhooksIdHandler,
  getV0WebhooksIdAttemptsHandler,
  getV0EventsHandler,
  getV0EventsIdHandler,
} from '../routes'

export const v0Handler = new Hono()
  .get(
    '/v0/teams/me',
    getV0TeamsMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/websets',
    getV0WebsetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets',
    postV0WebsetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/websets/:id',
    getV0WebsetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/:id',
    postV0WebsetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v0/websets/:id',
    deleteV0WebsetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/:id/cancel',
    postV0WebsetsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/:webset/searches',
    postV0WebsetsWebsetSearchesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/websets/:webset/searches/:id',
    getV0WebsetsWebsetSearchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/:webset/searches/:id/cancel',
    postV0WebsetsWebsetSearchesIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/:webset/enrichments',
    postV0WebsetsWebsetEnrichmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/websets/:webset/enrichments/:id',
    getV0WebsetsWebsetEnrichmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v0/websets/:webset/enrichments/:id',
    deleteV0WebsetsWebsetEnrichmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v0/websets/:webset/enrichments/:id',
    patchV0WebsetsWebsetEnrichmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/:webset/enrichments/:id/cancel',
    postV0WebsetsWebsetEnrichmentsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/websets/:webset/items/:id',
    getV0WebsetsWebsetItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v0/websets/:webset/items/:id',
    deleteV0WebsetsWebsetItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/websets/:webset/items',
    getV0WebsetsWebsetItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/websets/preview',
    postV0WebsetsPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/monitors',
    getV0MonitorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/monitors',
    postV0MonitorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/monitors/:id',
    getV0MonitorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v0/monitors/:id',
    deleteV0MonitorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v0/monitors/:id',
    patchV0MonitorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/monitors/:monitor/runs',
    getV0MonitorsMonitorRunsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/monitors/:monitor/runs/:id',
    getV0MonitorsMonitorRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/imports',
    getV0ImportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/imports',
    postV0ImportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/imports/:id',
    getV0ImportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v0/imports/:id',
    deleteV0ImportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v0/imports/:id',
    patchV0ImportsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/webhooks',
    getV0WebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0/webhooks',
    postV0WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/webhooks/:id',
    getV0WebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v0/webhooks/:id',
    deleteV0WebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v0/webhooks/:id',
    patchV0WebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/webhooks/:id/attempts',
    getV0WebhooksIdAttemptsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/events',
    getV0EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0/events/:id',
    getV0EventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
