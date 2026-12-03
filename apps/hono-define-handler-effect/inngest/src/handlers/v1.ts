import { Hono } from 'hono'
import {
  getV1EventsHandler,
  getV1EventsInternalIDHandler,
  getV1EventsInternalIDRunsHandler,
  getV1RunsRunIDHandler,
  deleteV1RunsRunIDHandler,
  getV1RunsRunIDJobsHandler,
  postV1SignalsHandler,
  getV1CancellationsHandler,
  postV1CancellationsHandler,
  deleteV1CancellationsIdHandler,
  getV1WebhooksHandler,
  postV1WebhooksHandler,
  getV1WebhooksIdHandler,
  putV1WebhooksIdHandler,
  deleteV1WebhooksIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/events',
    getV1EventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/:internalID',
    getV1EventsInternalIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/:internalID/runs',
    getV1EventsInternalIDRunsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/runs/:runID',
    getV1RunsRunIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/runs/:runID',
    deleteV1RunsRunIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/runs/:runID/jobs',
    getV1RunsRunIDJobsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/signals',
    postV1SignalsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cancellations',
    getV1CancellationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cancellations',
    postV1CancellationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/cancellations/:id',
    deleteV1CancellationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks',
    getV1WebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks',
    postV1WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks/:id',
    getV1WebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/webhooks/:id',
    putV1WebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/webhooks/:id',
    deleteV1WebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
