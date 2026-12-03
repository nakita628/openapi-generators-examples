import { Elysia } from 'elysia'
import { InlineResponse200Schema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ InlineResponse200: InlineResponse200Schema })
  .get('/v1', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1Query,
    response: { 200: 'InlineResponse200' },
    detail: {
      tags: [],
      description: 'Retrieve the location of an IP address',
      operationId: 'getV1',
    },
  })
