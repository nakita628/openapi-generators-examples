import { Hono } from 'hono'
import { getInboxRegistrationsHandler } from '../routes'

export const inboxRegistrationsHandler = new Hono().get(
  '/inbox_registrations',
  getInboxRegistrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
