import { Elysia, t } from 'elysia'
import { ZonesModel } from './model'

export const zones = new Elysia()
  .get('/zones', ({ query }) => { throw new Error('Not implemented') }, {
    query: ZonesModel.zone_listQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a list of zones', operationId: 'zone_list' },
  })
  .get('/zones/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.zone_list_typeParams,
    query: ZonesModel.zone_list_typeQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of zones of a given type',
      operationId: 'zone_list_type',
    },
  })
  .get('/zones/:type/:zoneId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.zoneParams,
    query: ZonesModel.zoneQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns metadata about a given zone', operationId: 'zone' },
  })
  .get('/zones/:type/:zoneId/forecast', ({ params }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.zone_forecastParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the current zone forecast for a given zone',
      operationId: 'zone_forecast',
    },
  })
  .get('/zones/:type/:zoneId/radio', ({ params }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.transmitter_zoneParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns transmitter object for a given zone',
      operationId: 'transmitter_zone',
    },
  })
  .get('/zones/forecast/:zoneId/observations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.zone_obsParams,
    query: ZonesModel.zone_obsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of observations for a given zone',
      operationId: 'zone_obs',
    },
  })
  .get('/zones/forecast/:zoneId/stations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.zone_stationsParams,
    query: ZonesModel.zone_stationsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of observation stations for a given zone',
      operationId: 'zone_stations',
    },
  })
