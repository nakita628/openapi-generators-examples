import { Hono } from 'hono'
import { getInboxUploadsHandler } from '../routes'

export const inboxUploadsHandler = new Hono().get(
  '/inbox_uploads',
  getInboxUploadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
