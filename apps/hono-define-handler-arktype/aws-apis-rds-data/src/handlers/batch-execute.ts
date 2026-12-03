import { Hono } from 'hono'
import { postBatchExecuteHandler } from '../routes'

export const batchExecuteHandler = new Hono().post(
  '/BatchExecute',
  postBatchExecuteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
