import { Hono } from 'hono'
import { postReturnpolicyBatchHandler } from '../routes'

export const returnpolicyHandler = new Hono().post(
  '/returnpolicy/batch',
  postReturnpolicyBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
