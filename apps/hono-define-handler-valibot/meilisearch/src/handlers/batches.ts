import { Hono } from 'hono'
import { getBatchesHandler, getBatchesBatchUidHandler } from '../routes'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    getBatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/batches/:batchUid',
    getBatchesBatchUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
