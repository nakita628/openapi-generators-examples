import { Hono } from 'hono'
import {
  getEventsHandler,
  postEventsHandler,
  postEventsBatchHandler,
  postEventsEstimateFeesHandler,
  postEventsEstimateInstantFeesHandler,
  postEventsBatchEstimateInstantFeesHandler,
  getEventsTransactionIdHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events',
    postEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/batch',
    postEventsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/estimate_fees',
    postEventsEstimateFeesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/estimate_instant_fees',
    postEventsEstimateInstantFeesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/batch_estimate_instant_fees',
    postEventsBatchEstimateInstantFeesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:transaction_id',
    getEventsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
