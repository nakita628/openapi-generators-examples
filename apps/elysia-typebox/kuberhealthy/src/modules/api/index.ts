import { Elysia, t } from 'elysia'
import { EventSummarySchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ EventSummary: EventSummarySchema })
  .get('/api/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiEventsQuery,
    response: { 200: ApiModel.getApiEventsResponse200, 400: t.Void() },
    detail: {
      tags: [],
      summary: 'List Kubernetes events for a check',
      operationId: 'getApiEvents',
    },
  })
  .get('/api/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLogsQuery,
    response: { 200: t.Void(), 400: t.Void(), 406: t.Void() },
    detail: { tags: [], summary: 'Retrieve logs for a checker pod', operationId: 'getApiLogs' },
  })
  .get('/api/logs/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLogsStreamQuery,
    response: { 200: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: [],
      summary: 'Stream logs for a running checker pod',
      operationId: 'getApiLogsStream',
    },
  })
  .post('/api/run', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiRunQuery,
    response: { 202: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: [],
      summary: 'Trigger an immediate healthcheck run',
      operationId: 'postApiRun',
    },
  })
