import { Elysia } from 'elysia'
import { PingModel } from './model'

export const ping = new Elysia().get('/:format/Ping/:seconds', ({ params }) => { throw new Error('Not implemented') }, {
  params: PingModel.XPingParams,
  response: { 200: PingModel.XPingResponse200 },
  detail: { tags: [], summary: 'X Ping', description: 'Ping NFL API', operationId: 'XPing' },
})
