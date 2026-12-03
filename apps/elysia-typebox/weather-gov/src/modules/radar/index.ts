import { Elysia, t } from 'elysia'
import { RadarModel } from './model'

export const radar = new Elysia()
  .get('/radar/servers', ({ query }) => { throw new Error('Not implemented') }, {
    query: RadarModel.radar_serversQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of radar servers',
      operationId: 'radar_servers',
    },
  })
  .get('/radar/servers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RadarModel.radar_serverParams,
    query: RadarModel.radar_serverQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a given radar server',
      operationId: 'radar_server',
    },
  })
  .get('/radar/spgds', ({ query }) => { throw new Error('Not implemented') }, {
    query: RadarModel.radar_spgdsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a list of radar spgds', operationId: 'radar_spgds' },
  })
  .get('/radar/stations', ({ query }) => { throw new Error('Not implemented') }, {
    query: RadarModel.radar_stationsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of radar stations',
      operationId: 'radar_stations',
    },
  })
  .get('/radar/stations/:stationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RadarModel.radar_stationParams,
    query: RadarModel.radar_stationQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a given radar station',
      operationId: 'radar_station',
    },
  })
  .get('/radar/stations/:stationId/alarms', ({ params }) => { throw new Error('Not implemented') }, {
    params: RadarModel.radar_station_alarmsParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a given radar station alarms',
      operationId: 'radar_station_alarms',
    },
  })
  .get('/radar/queues/:host', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RadarModel.radar_queueParams,
    query: RadarModel.radar_queueQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a given radar queue',
      operationId: 'radar_queue',
    },
  })
  .get('/radar/profilers/:stationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RadarModel.radar_profilerParams,
    query: RadarModel.radar_profilerQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a given radar wind profiler',
      operationId: 'radar_profiler',
    },
  })
