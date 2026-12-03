import { Elysia } from 'elysia'
import { ErrorSchema, FormatQueryOutputBodySchema } from '../../components/schemas'
import { FormatQueryModel } from './model'

export const formatQuery = new Elysia()
  .model({ Error: ErrorSchema, FormatQueryOutputBody: FormatQueryOutputBodySchema })
  .get('/format_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: FormatQueryModel.formatQueryQuery,
    response: { 200: 'FormatQueryOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Format a PromQL query', operationId: 'format-query' },
  })
  .post('/format_query', ({ body }) => { throw new Error('Not implemented') }, {
    body: FormatQueryModel.formatQueryPostBody,
    response: { 200: 'FormatQueryOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Format a PromQL query', operationId: 'format-query-post' },
  })
