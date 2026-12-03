import { Hono } from 'hono'
import { getInboxHandler } from '../routes'

export const inboxHandler = new Hono().get(
  '/Inbox',
  getInboxHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
