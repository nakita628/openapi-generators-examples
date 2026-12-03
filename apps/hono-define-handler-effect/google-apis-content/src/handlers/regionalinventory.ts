import { Hono } from 'hono'
import { postRegionalinventoryBatchHandler } from '../routes'

export const regionalinventoryHandler = new Hono().post(
  '/regionalinventory/batch',
  postRegionalinventoryBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
