import { Elysia } from 'elysia'
import { ErrorSchema, ParseQueryOutputBodySchema } from '../../components/schemas'
import { ParseQueryModel } from './model'

export const parseQuery = new Elysia()
  .model({ Error: ErrorSchema, ParseQueryOutputBody: ParseQueryOutputBodySchema })
  .get('/parse_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: ParseQueryModel.parseQueryQuery,
    response: { 200: 'ParseQueryOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Parse a PromQL query', operationId: 'parse-query' },
  })
  .post('/parse_query', ({ body }) => { throw new Error('Not implemented') }, {
    body: ParseQueryModel.parseQueryPostBody,
    response: { 200: 'ParseQueryOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Parse a PromQL query', operationId: 'parse-query-post' },
  })
