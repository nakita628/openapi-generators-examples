import { Elysia } from 'elysia'
import { EventSchema } from '../../components/schemas'
import { QueryJsonModel } from './model'

export const queryJson = new Elysia()
  .model({ Event: EventSchema })
  .get('/query.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryJsonModel.getQueryJsonQuery,
    response: { 200: QueryJsonModel.getQueryJsonResponse200 },
    detail: {
      tags: ['Events'],
      summary: 'Geographic API',
      description: 'Geographic API',
      operationId: 'getQuery.json',
    },
  })
