import { Hono } from 'hono'
import { postLocalinventoryBatchHandler } from '../routes'

export const localinventoryHandler = new Hono().post(
  '/localinventory/batch',
  postLocalinventoryBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
