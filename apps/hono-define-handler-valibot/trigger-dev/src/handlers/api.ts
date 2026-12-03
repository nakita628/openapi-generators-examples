import { Hono } from 'hono'
import {
  postApiV1EventsHandler,
  postApiV3BatchesHandler,
  postApiV3BatchesBatchIdItemsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/v1/events',
    postApiV1EventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/batches',
    postApiV3BatchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/batches/:batchId/items',
    postApiV3BatchesBatchIdItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
