import { Hono } from 'hono'
import {
  getBulkEventsRetryHandler,
  postBulkEventsRetryHandler,
  getBulkEventsRetryPlanHandler,
  getBulkEventsRetryIdHandler,
  postBulkEventsRetryIdCancelHandler,
  getBulkIgnoredEventsRetryHandler,
  postBulkIgnoredEventsRetryHandler,
  getBulkIgnoredEventsRetryPlanHandler,
  getBulkIgnoredEventsRetryIdHandler,
  postBulkIgnoredEventsRetryIdCancelHandler,
  getBulkRequestsRetryHandler,
  postBulkRequestsRetryHandler,
  getBulkRequestsRetryPlanHandler,
  getBulkRequestsRetryIdHandler,
  postBulkRequestsRetryIdCancelHandler,
} from '../routes'

export const bulkHandler = new Hono()
  .get(
    '/bulk/events/retry',
    getBulkEventsRetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/events/retry',
    postBulkEventsRetryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/events/retry/plan',
    getBulkEventsRetryPlanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/events/retry/:id',
    getBulkEventsRetryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/events/retry/:id/cancel',
    postBulkEventsRetryIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/ignored-events/retry',
    getBulkIgnoredEventsRetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/ignored-events/retry',
    postBulkIgnoredEventsRetryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/ignored-events/retry/plan',
    getBulkIgnoredEventsRetryPlanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/ignored-events/retry/:id',
    getBulkIgnoredEventsRetryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/ignored-events/retry/:id/cancel',
    postBulkIgnoredEventsRetryIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/requests/retry',
    getBulkRequestsRetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/requests/retry',
    postBulkRequestsRetryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/requests/retry/plan',
    getBulkRequestsRetryPlanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk/requests/retry/:id',
    getBulkRequestsRetryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/requests/retry/:id/cancel',
    postBulkRequestsRetryIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
