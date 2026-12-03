import { Elysia } from 'elysia'
import { PingModel } from './model'

export const ping = new Elysia().get('/ping', () => { throw new Error('Not implemented') }, {
  response: { 200: PingModel.pong_ping_getResponse200 },
  detail: {
    tags: [],
    summary: 'Pong',
    description:
      'Sanity check.\nThis will let the user know that the service is operational.\nAnd this path operation will:\n* show a lifesign',
    operationId: 'pong_ping_get',
  },
})
