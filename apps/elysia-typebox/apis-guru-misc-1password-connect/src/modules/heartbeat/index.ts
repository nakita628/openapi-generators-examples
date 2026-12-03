import { Elysia, t } from 'elysia'
import { HeartbeatModel } from './model'

export const heartbeat = new Elysia().get('/heartbeat', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Health'],
    summary: 'Ping the server for liveness',
    operationId: 'GetHeartbeat',
  },
})
