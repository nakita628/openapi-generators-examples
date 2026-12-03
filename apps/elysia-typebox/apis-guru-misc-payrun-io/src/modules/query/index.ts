import { Elysia } from 'elysia'
import { ErrorModelSchema, QuerySchema } from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, Query: QuerySchema })
  .post('/Query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QueryModel.GetQueryResponseHeaders,
    body: 'Query',
    response: {
      200: QueryModel.GetQueryResponseResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Query'],
      summary: 'Get the query result',
      description: 'Get the results for the specified query',
      operationId: 'GetQueryResponse',
    },
  })
