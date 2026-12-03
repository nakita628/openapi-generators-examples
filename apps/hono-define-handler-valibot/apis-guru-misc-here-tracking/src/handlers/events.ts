import { Hono } from 'hono'
import {
  getEventsV3Handler,
  getEventsV3HealthHandler,
  getEventsV3StatusesHandler,
  getEventsV3StatusesDeviceCountsHandler,
  getEventsV3VersionHandler,
  getEventsV3TrackingIdHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/v3',
    getEventsV3Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/v3/health',
    getEventsV3HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/v3/statuses',
    getEventsV3StatusesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/v3/statuses/deviceCounts',
    getEventsV3StatusesDeviceCountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/v3/version',
    getEventsV3VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/v3/:trackingId',
    getEventsV3TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
