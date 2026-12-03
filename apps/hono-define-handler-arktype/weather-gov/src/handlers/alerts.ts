import { Hono } from 'hono'
import {
  getAlertsHandler,
  getAlertsActiveHandler,
  getAlertsActiveCountHandler,
  getAlertsActiveZoneZoneIdHandler,
  getAlertsActiveAreaAreaHandler,
  getAlertsActiveRegionRegionHandler,
  getAlertsTypesHandler,
  getAlertsIdHandler,
} from '../routes'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    getAlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/active',
    getAlertsActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/active/count',
    getAlertsActiveCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/active/zone/:zoneId',
    getAlertsActiveZoneZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/active/area/:area',
    getAlertsActiveAreaAreaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/active/region/:region',
    getAlertsActiveRegionRegionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/types',
    getAlertsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:id',
    getAlertsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
