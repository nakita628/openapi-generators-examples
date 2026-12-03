import { Elysia, t } from 'elysia'
import { StationsModel } from './model'

export const stations = new Elysia()
  .get('/stations/:stationId/observations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StationsModel.station_observation_listParams,
    query: StationsModel.station_observation_listQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of observations for a given station',
      operationId: 'station_observation_list',
    },
  })
  .get('/stations/:stationId/observations/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StationsModel.station_observation_latestParams,
    query: StationsModel.station_observation_latestQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the latest observation for a station',
      operationId: 'station_observation_latest',
    },
  })
  .get('/stations/:stationId/observations/:time', ({ params }) => { throw new Error('Not implemented') }, {
    params: StationsModel.station_observation_timeParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a single observation.',
      operationId: 'station_observation_time',
    },
  })
  .get('/stations/:stationId/tafs', ({ params }) => { throw new Error('Not implemented') }, {
    params: StationsModel.tafsParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns Terminal Aerodrome Forecasts for the specified airport station.',
      operationId: 'tafs',
    },
  })
  .get('/stations/:stationId/tafs/:date/:time', ({ params }) => { throw new Error('Not implemented') }, {
    params: StationsModel.tafParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a single Terminal Aerodrome Forecast.',
      operationId: 'taf',
    },
  })
  .get('/stations', ({ query }) => { throw new Error('Not implemented') }, {
    query: StationsModel.obs_stationsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of observation stations.',
      operationId: 'obs_stations',
    },
  })
  .get('/stations/:stationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StationsModel.obs_stationParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a given observation station',
      operationId: 'obs_station',
    },
  })
