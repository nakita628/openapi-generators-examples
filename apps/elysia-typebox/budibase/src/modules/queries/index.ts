import { Elysia } from 'elysia'
import {
  ExecuteQuerySchema,
  ExecuteQueryOutputSchema,
  NameSearchSchema,
  QuerySearchSchema,
} from '../../components/schemas'
import { QueriesModel } from './model'

export const queries = new Elysia()
  .model({
    ExecuteQuery: ExecuteQuerySchema,
    ExecuteQueryOutput: ExecuteQueryOutputSchema,
    NameSearch: NameSearchSchema,
    QuerySearch: QuerySearchSchema,
  })
  .post('/queries/:queryId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueriesModel.queryExecuteParams,
    headers: QueriesModel.queryExecuteHeaders,
    body: 'ExecuteQuery',
    response: { 200: 'ExecuteQueryOutput' },
    detail: {
      tags: ['queries'],
      summary: 'Execute a query',
      description:
        'Queries which have been created within a Budibase app can be executed using this,',
      operationId: 'queryExecute',
    },
  })
  .post('/queries/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QueriesModel.querySearchHeaders,
    body: 'NameSearch',
    response: { 200: 'QuerySearch' },
    detail: {
      tags: ['queries'],
      summary: 'Search for queries',
      description: 'Based on query properties (currently only name) search for queries.',
      operationId: 'querySearch',
    },
  })
