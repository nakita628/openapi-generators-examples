import { Elysia, t } from 'elysia'
import { LogsSocketModel } from './model'

export const logsSocket = new Elysia().get('/logs-socket/:appId', ({ params }) => { throw new Error('Not implemented') }, {
  params: LogsSocketModel.getLogsSocketByAppIdParams,
  response: { default: t.Void() },
  detail: {
    tags: ['all'],
    description:
      'WebSocket to get logs for :appID. Optional queryString arg bind_to_es=true to bind WS on log storage and not real time AMQP broker',
    operationId: 'getLogsSocketByAppId',
  },
})
