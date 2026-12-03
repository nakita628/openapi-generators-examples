import { Elysia } from 'elysia'
import { ListLogsResponseSchema, LogSchema, LogSummarySchema } from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({ ListLogsResponse: ListLogsResponseSchema, Log: LogSchema, LogSummary: LogSummarySchema })
  .get('/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.logsListQuery,
    response: { 200: 'ListLogsResponse' },
    detail: { tags: ['Logs'], summary: 'Retrieve a list of logs', operationId: 'logs/list' },
  })
  .get('/logs/:log_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.logsGetParams,
    response: { 200: 'Log' },
    detail: { tags: ['Logs'], summary: 'Retrieve a single log', operationId: 'logs/get' },
  })
