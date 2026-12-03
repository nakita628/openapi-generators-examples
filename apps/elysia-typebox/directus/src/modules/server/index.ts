import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ServerModel } from './model'

export const server = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/server/info', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServerModel.serverInfoResponse200,
      401: ServerModel.serverInfoResponse401,
      404: ServerModel.serverInfoResponse404,
    },
    detail: {
      tags: ['Server'],
      summary: 'System Info',
      description: 'Perform a system status check and return the options.',
      operationId: 'serverInfo',
    },
  })
  .get('/server/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Ping',
      description: 'Ping, pong. Ping.. pong.',
      operationId: 'ping',
    },
  })
