import { Hono } from 'hono'
import { postPushSubscribeHandler, postPushUnsubscribeHandler } from '../routes'

export const pushHandler = new Hono()
  .post(
    '/push/subscribe',
    postPushSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push/unsubscribe',
    postPushUnsubscribeHandler(async (c) => { throw new Error('Not implemented') }),
  )
