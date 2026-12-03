import { Hono } from 'hono'
import { getActionUntagResourceHandler, postActionUntagResourceHandler } from '../routes'

export const actionUntagResourceHandler = new Hono()
  .get(
    '/#Action=UntagResource',
    getActionUntagResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagResource',
    postActionUntagResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
