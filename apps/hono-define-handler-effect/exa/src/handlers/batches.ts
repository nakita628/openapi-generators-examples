import { Hono } from 'hono'
import {
  getBatchesHandler,
  postBatchesHandler,
  getBatchesIdHandler,
  deleteBatchesIdHandler,
  postBatchesIdCancelHandler,
} from '../routes'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    getBatchesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/batches',
    postBatchesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/batches/:id',
    getBatchesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/batches/:id',
    deleteBatchesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/batches/:id/cancel',
    postBatchesIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
