import { Hono } from 'hono'
import { postEmailsUnsubscribeHandler, postEmailsUnsubscribeResubscribeHandler } from '../routes'

export const emailsHandler = new Hono()
  .post(
    '/emails/unsubscribe',
    postEmailsUnsubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails/unsubscribe/resubscribe',
    postEmailsUnsubscribeResubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
