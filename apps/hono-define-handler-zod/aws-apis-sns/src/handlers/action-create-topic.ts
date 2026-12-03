import { Hono } from 'hono'
import { getActionCreateTopicHandler, postActionCreateTopicHandler } from '../routes'

export const actionCreateTopicHandler = new Hono()
  .get(
    '/#Action=CreateTopic',
    getActionCreateTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTopic',
    postActionCreateTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
