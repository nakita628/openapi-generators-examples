import { Hono } from 'hono'
import { postReturnaddressBatchHandler } from '../routes'

export const returnaddressHandler = new Hono().post(
  '/returnaddress/batch',
  postReturnaddressBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
