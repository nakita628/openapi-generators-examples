import { Elysia } from 'elysia'
import { MinKeepAliveVersionModel } from './model'

export const minKeepAliveVersion = new Elysia().get('/min_keep_alive_version', () => { throw new Error('Not implemented') }, {
  response: { 200: MinKeepAliveVersionModel.getMinKeepAliveVersionResponse200 },
  detail: {
    tags: ['setting'],
    summary: 'get minimum worker versions required to stay alive',
    operationId: 'getMinKeepAliveVersion',
  },
})
