import { Hono } from 'hono'
import {
  getBatchHandler,
  postBatchHandler,
  getBatchIdHandler,
  deleteBatchIdHandler,
} from '../routes'

export const batchHandler = new Hono()
  .get(
    '/batch',
    getBatchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/batch',
    postBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/batch/:id',
    getBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/batch/:id',
    deleteBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
