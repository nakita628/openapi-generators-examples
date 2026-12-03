import { Hono } from 'hono'
import {
  getZonesHandler,
  getZonesTypeHandler,
  getZonesTypeZoneIdHandler,
  getZonesTypeZoneIdForecastHandler,
  getZonesTypeZoneIdRadioHandler,
  getZonesForecastZoneIdObservationsHandler,
  getZonesForecastZoneIdStationsHandler,
} from '../routes'

export const zonesHandler = new Hono()
  .get(
    '/zones',
    getZonesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zones/:type',
    getZonesTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zones/:type/:zoneId',
    getZonesTypeZoneIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zones/:type/:zoneId/forecast',
    getZonesTypeZoneIdForecastHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zones/:type/:zoneId/radio',
    getZonesTypeZoneIdRadioHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zones/forecast/:zoneId/observations',
    getZonesForecastZoneIdObservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zones/forecast/:zoneId/stations',
    getZonesForecastZoneIdStationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
