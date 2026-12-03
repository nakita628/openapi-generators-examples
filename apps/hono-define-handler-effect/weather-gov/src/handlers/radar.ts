import { Hono } from 'hono'
import {
  getRadarServersHandler,
  getRadarServersIdHandler,
  getRadarSpgdsHandler,
  getRadarStationsHandler,
  getRadarStationsStationIdHandler,
  getRadarStationsStationIdAlarmsHandler,
  getRadarQueuesHostHandler,
  getRadarProfilersStationIdHandler,
} from '../routes'

export const radarHandler = new Hono()
  .get(
    '/radar/servers',
    getRadarServersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/servers/:id',
    getRadarServersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/spgds',
    getRadarSpgdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/stations',
    getRadarStationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/stations/:stationId',
    getRadarStationsStationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/stations/:stationId/alarms',
    getRadarStationsStationIdAlarmsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/queues/:host',
    getRadarQueuesHostHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/radar/profilers/:stationId',
    getRadarProfilersStationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
