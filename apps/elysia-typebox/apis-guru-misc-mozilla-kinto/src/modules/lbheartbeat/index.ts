import { Elysia } from 'elysia'
import { LbheartbeatModel } from './model'

export const lbheartbeat = new Elysia().get('/__lbheartbeat__', () => { throw new Error('Not implemented') }, {
  response: { 200: LbheartbeatModel.__lbheartbeat__Response200 },
  detail: { tags: ['Utilities'], operationId: '__lbheartbeat__' },
})
