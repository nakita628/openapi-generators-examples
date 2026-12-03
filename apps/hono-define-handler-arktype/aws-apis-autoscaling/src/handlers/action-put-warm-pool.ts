import { Hono } from 'hono'
import { getActionPutWarmPoolHandler, postActionPutWarmPoolHandler } from '../routes'

export const actionPutWarmPoolHandler = new Hono()
  .get(
    '/#Action=PutWarmPool',
    getActionPutWarmPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutWarmPool',
    postActionPutWarmPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
