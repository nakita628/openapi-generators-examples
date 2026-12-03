import { Elysia } from 'elysia'
import { EmptySchema, ErrorSchema, LogSchema, LogsSchema } from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({ Empty: EmptySchema, Error: ErrorSchema, Log: LogSchema, Logs: LogsSchema })
  .get('/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.getLogsQuery,
    response: { 200: 'Logs', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'getLogs',
      security: [{ OAuth2: ['api.lucidtech.ai/logs:read'] }],
    },
  })
  .options('/logs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsLogs' },
  })
  .get('/logs/:logId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsByLogIdParams,
    response: { 200: 'Log', 400: 'Error', 403: 'Error', 404: 'Error', 415: 'Error', 500: 'Error' },
    detail: {
      tags: [],
      operationId: 'getLogsByLogId',
      security: [{ OAuth2: ['api.lucidtech.ai/logs:read'] }],
    },
  })
  .options('/logs/:logId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LogsModel.optionsLogsByLogIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsLogsByLogId' },
  })
