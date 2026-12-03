import { Hono } from 'hono'
import { getAlertsResourceArnHandler } from '../routes'

export const alertsResourceArnHandler = new Hono().get(
  '/alerts#resourceArn',
  getAlertsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
