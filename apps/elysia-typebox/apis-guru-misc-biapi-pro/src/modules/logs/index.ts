import { Elysia } from 'elysia'
import { ConnectionLogSchema } from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({ ConnectionLog: ConnectionLogSchema })
  .get('/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.getLogsQuery,
    response: { 200: LogsModel.getLogsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      operationId: 'getLogs',
    },
  })
