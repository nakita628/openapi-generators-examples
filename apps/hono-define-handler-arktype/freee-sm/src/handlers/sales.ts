import { Hono } from 'hono'
import {
  getSalesHandler,
  postSalesHandler,
  getSalesIdHandler,
  patchSalesIdHandler,
  postSalesIdCancellationHandler,
  putSalesIdCollectionStatusHandler,
} from '../routes'

export const salesHandler = new Hono()
  .get(
    '/sales',
    getSalesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sales',
    postSalesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sales/:id',
    getSalesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sales/:id',
    patchSalesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sales/:id/cancellation',
    postSalesIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sales/:id/collection_status',
    putSalesIdCollectionStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
