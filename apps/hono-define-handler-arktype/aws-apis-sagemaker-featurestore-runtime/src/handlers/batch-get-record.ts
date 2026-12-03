import { Hono } from 'hono'
import { postBatchGetRecordHandler } from '../routes'

export const batchGetRecordHandler = new Hono().post(
  '/BatchGetRecord',
  postBatchGetRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
