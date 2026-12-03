import { Hono } from 'hono'
import { getEmailHardBouncesHandler, getEmailUnsubscribesHandler } from '../routes'

export const emailHandler = new Hono()
  .get(
    '/email/hard_bounces',
    getEmailHardBouncesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/unsubscribes',
    getEmailUnsubscribesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
