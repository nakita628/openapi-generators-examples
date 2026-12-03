import { Hono } from 'hono'
import {
  getReportsEventsHandler,
  getReportsRouteHandler,
  getReportsStopsHandler,
  getReportsSummaryHandler,
  getReportsTripsHandler,
} from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/reports/events',
    getReportsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/route',
    getReportsRouteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/stops',
    getReportsStopsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/summary',
    getReportsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reports/trips',
    getReportsTripsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
