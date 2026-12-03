import { Hono } from 'hono'
import {
  getV2CalendarMarketHandler,
  getV2ClockHandler,
  getV2EventsAdminActionsHandler,
  getV2EventsFundingStatusHandler,
  getV2EventsIposHandler,
  getV2EventsJournalsStatusHandler,
  getV2EventsRebalancerHandler,
  getV2EventsSystemHandler,
  getV2EventsTradesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/calendar/:market',
    getV2CalendarMarketHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/clock',
    getV2ClockHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/admin-actions',
    getV2EventsAdminActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/funding/status',
    getV2EventsFundingStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/ipos',
    getV2EventsIposHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/journals/status',
    getV2EventsJournalsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/rebalancer',
    getV2EventsRebalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/system',
    getV2EventsSystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/trades',
    getV2EventsTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
