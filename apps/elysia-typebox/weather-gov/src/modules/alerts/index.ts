import { Elysia, t } from 'elysia'
import { AlertsModel } from './model'

export const alerts = new Elysia()
  .get('/alerts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.alerts_queryQuery,
    response: { 200: t.Void(), 301: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns all alerts', operationId: 'alerts_query' },
  })
  .get('/alerts/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlertsModel.alerts_activeQuery,
    response: { 200: t.Void(), 301: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns all currently active alerts',
      operationId: 'alerts_active',
    },
  })
  .get('/alerts/active/count', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns info on the number of active alerts',
      operationId: 'alerts_active_count',
    },
  })
  .get('/alerts/active/zone/:zoneId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.alerts_active_zoneParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns active alerts for the given NWS public zone or county',
      operationId: 'alerts_active_zone',
    },
  })
  .get('/alerts/active/area/:area', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.alerts_active_areaParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns active alerts for the given area (state or marine area)',
      operationId: 'alerts_active_area',
    },
  })
  .get('/alerts/active/region/:region', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.alerts_active_regionParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns active alerts for the given marine region',
      operationId: 'alerts_active_region',
    },
  })
  .get('/alerts/types', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a list of alert types', operationId: 'alerts_types' },
  })
  .get('/alerts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlertsModel.alerts_singleParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a specific alert', operationId: 'alerts_single' },
  })
