import { Hono } from 'hono'
import { getScheduledPaymentsHandler } from '../routes'

export const scheduledPaymentsHandler = new Hono().get(
  '/scheduled-payments',
  getScheduledPaymentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
