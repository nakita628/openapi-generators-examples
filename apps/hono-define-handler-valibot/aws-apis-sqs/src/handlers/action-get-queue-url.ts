import { Hono } from 'hono'
import { getActionGetQueueUrlHandler, postActionGetQueueUrlHandler } from '../routes'

export const actionGetQueueUrlHandler = new Hono()
  .get(
    '/#Action=GetQueueUrl',
    getActionGetQueueUrlHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetQueueUrl',
    postActionGetQueueUrlHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
