import { Hono } from 'hono'
import { postBatchGetChannelHandler } from '../routes'

export const batchGetChannelHandler = new Hono().post(
  '/BatchGetChannel',
  postBatchGetChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
