import { Hono } from 'hono'
import { postBatchGetStreamKeyHandler } from '../routes'

export const batchGetStreamKeyHandler = new Hono().post(
  '/BatchGetStreamKey',
  postBatchGetStreamKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
