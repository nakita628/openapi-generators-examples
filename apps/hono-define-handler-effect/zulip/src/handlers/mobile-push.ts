import { Hono } from 'hono'
import {
  postMobilePushTestNotificationHandler,
  postMobilePushE2eeTestNotificationHandler,
  postMobilePushRegisterHandler,
} from '../routes'

export const mobilePushHandler = new Hono()
  .post(
    '/mobile_push/test_notification',
    postMobilePushTestNotificationHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mobile_push/e2ee/test_notification',
    postMobilePushE2eeTestNotificationHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mobile_push/register',
    postMobilePushRegisterHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
