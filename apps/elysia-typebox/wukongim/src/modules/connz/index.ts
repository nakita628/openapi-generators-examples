import { Elysia } from 'elysia'
import { ConnectionInfoSchema, ConnzResponseSchema } from '../../components/schemas'
import { ConnzModel } from './model'

export const connz = new Elysia()
  .model({ ConnectionInfo: ConnectionInfoSchema, ConnzResponse: ConnzResponseSchema })
  .get('/connz', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnzModel.getConnzQuery,
    response: { 200: 'ConnzResponse' },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get Connection Information',
      description: 'Get detailed information about connections',
      operationId: 'getConnz',
    },
  })
