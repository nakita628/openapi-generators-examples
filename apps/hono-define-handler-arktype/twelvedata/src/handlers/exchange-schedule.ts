import { Hono } from 'hono'
import { getExchangeScheduleHandler } from '../routes'

export const exchangeScheduleHandler = new Hono().get(
  '/exchange_schedule',
  getExchangeScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
