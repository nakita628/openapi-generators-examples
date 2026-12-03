import { Hono } from 'hono'
import {
  getActionSetIdentityNotificationTopicHandler,
  postActionSetIdentityNotificationTopicHandler,
} from '../routes'

export const actionSetIdentityNotificationTopicHandler = new Hono()
  .get(
    '/#Action=SetIdentityNotificationTopic',
    getActionSetIdentityNotificationTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetIdentityNotificationTopic',
    postActionSetIdentityNotificationTopicHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
