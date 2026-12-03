import { Elysia, t } from 'elysia'
import { ConfigLogSchema } from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({ ConfigLog: ConfigLogSchema })
  .get('/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.getConfigQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Get configuration of the API.',
      description: '<br><br>',
      operationId: 'getConfig',
    },
  })
  .post('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Insert/update configuration key(s)/value(s) on the API.',
      operationId: 'postConfig',
    },
  })
  .get('/config/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.getConfigLogsQuery,
    response: { 200: ConfigModel.getConfigLogsResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Get configuration change history of the API.',
      description: '<br><br>',
      operationId: 'getConfigLogs',
    },
  })
