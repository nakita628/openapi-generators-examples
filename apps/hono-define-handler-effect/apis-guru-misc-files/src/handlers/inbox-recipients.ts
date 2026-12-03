import { Hono } from 'hono'
import { getInboxRecipientsHandler, postInboxRecipientsHandler } from '../routes'

export const inboxRecipientsHandler = new Hono()
  .get(
    '/inbox_recipients',
    getInboxRecipientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbox_recipients',
    postInboxRecipientsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
