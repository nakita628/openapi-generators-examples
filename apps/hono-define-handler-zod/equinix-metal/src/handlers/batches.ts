import { Hono } from 'hono'
import { getBatchesIdHandler, deleteBatchesIdHandler } from '../routes'

export const batchesHandler = new Hono()
  .get(
    '/batches/:id',
    getBatchesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/batches/:id',
    deleteBatchesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
