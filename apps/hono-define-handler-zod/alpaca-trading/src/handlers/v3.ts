import { Hono } from 'hono'
import { getV3CalendarMarketHandler, getV3ClockHandler } from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/calendar/:market',
    getV3CalendarMarketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/clock',
    getV3ClockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
