import { Hono } from 'hono'
import { getActionDeleteTopicHandler, postActionDeleteTopicHandler } from '../routes'

export const actionDeleteTopicHandler = new Hono()
  .get(
    '/#Action=DeleteTopic',
    getActionDeleteTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTopic',
    postActionDeleteTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
