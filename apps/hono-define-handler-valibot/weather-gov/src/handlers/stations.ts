import { Hono } from 'hono'
import {
  getStationsStationIdObservationsHandler,
  getStationsStationIdObservationsLatestHandler,
  getStationsStationIdObservationsTimeHandler,
  getStationsStationIdTafsHandler,
  getStationsStationIdTafsDateTimeHandler,
  getStationsHandler,
  getStationsStationIdHandler,
} from '../routes'

export const stationsHandler = new Hono()
  .get(
    '/stations/:stationId/observations',
    getStationsStationIdObservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stations/:stationId/observations/latest',
    getStationsStationIdObservationsLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stations/:stationId/observations/:time',
    getStationsStationIdObservationsTimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stations/:stationId/tafs',
    getStationsStationIdTafsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stations/:stationId/tafs/:date/:time',
    getStationsStationIdTafsDateTimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stations',
    getStationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stations/:stationId',
    getStationsStationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
