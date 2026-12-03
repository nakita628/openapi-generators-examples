import { Hono } from 'hono'
import { getEmailsHandler } from '../routes'

export const emailsHandler = new Hono().get(
  '/emails',
  getEmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
