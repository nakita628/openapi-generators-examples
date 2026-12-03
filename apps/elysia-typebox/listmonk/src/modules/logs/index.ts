import { Elysia } from 'elysia'
import { LogsModel } from './model'

export const logs = new Elysia().get('/logs', () => { throw new Error('Not implemented') }, {
  response: { 200: LogsModel.getLogsResponse200 },
  detail: {
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    operationId: 'getLogs',
  },
})
