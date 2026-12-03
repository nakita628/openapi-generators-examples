import { Hono } from 'hono'
import {
  getActionListSubscriptionsByTopicHandler,
  postActionListSubscriptionsByTopicHandler,
} from '../routes'

export const actionListSubscriptionsByTopicHandler = new Hono()
  .get(
    '/#Action=ListSubscriptionsByTopic',
    getActionListSubscriptionsByTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSubscriptionsByTopic',
    postActionListSubscriptionsByTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
