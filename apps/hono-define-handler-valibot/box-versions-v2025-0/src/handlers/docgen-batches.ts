import { Hono } from 'hono'
import { postDocgenBatchesHandler } from '../routes'

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  postDocgenBatchesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
