import { Hono } from 'hono'
import { getActionUnsubscribeHandler, postActionUnsubscribeHandler } from '../routes'

export const actionUnsubscribeHandler = new Hono()
  .get(
    '/#Action=Unsubscribe',
    getActionUnsubscribeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=Unsubscribe',
    postActionUnsubscribeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
