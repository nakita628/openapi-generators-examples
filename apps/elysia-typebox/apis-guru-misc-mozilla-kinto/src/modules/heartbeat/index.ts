import { Elysia } from 'elysia'
import { HeartbeatModel } from './model'

export const heartbeat = new Elysia().get('/__heartbeat__', () => { throw new Error('Not implemented') }, {
  response: {
    200: HeartbeatModel.__heartbeat__Response200,
    503: HeartbeatModel.__heartbeat__Response503,
  },
  detail: { tags: ['Utilities'], operationId: '__heartbeat__' },
})
