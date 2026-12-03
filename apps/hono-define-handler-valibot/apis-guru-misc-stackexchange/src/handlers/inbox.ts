import { Hono } from 'hono'
import { getInboxHandler, getInboxUnreadHandler } from '../routes'

export const inboxHandler = new Hono()
  .get(
    '/inbox',
    getInboxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inbox/unread',
    getInboxUnreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
