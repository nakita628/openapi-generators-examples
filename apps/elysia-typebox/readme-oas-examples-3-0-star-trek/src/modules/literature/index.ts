import { Elysia } from 'elysia'
import {
  ErrorSchema,
  LiteratureBaseSchema,
  LiteratureBaseResponseSchema,
  LiteratureFullSchema,
  LiteratureFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { LiteratureModel } from './model'

export const literature = new Elysia()
  .model({
    Error: ErrorSchema,
    LiteratureBase: LiteratureBaseSchema,
    LiteratureBaseResponse: LiteratureBaseResponseSchema,
    LiteratureFull: LiteratureFullSchema,
    LiteratureFullResponse: LiteratureFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/literature', ({ query }) => { throw new Error('Not implemented') }, {
    query: LiteratureModel.getLiteratureQuery,
    response: { 200: 'LiteratureFullResponse', default: 'Error' },
    detail: {
      tags: ['Literature'],
      description: 'Retrival of a single literature',
      operationId: 'getLiterature',
    },
  })
  .get('/literature/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: LiteratureModel.getLiteratureSearchQuery,
    response: { 200: 'LiteratureBaseResponse', default: 'Error' },
    detail: {
      tags: ['Literature'],
      description: 'Pagination over literature',
      operationId: 'getLiteratureSearch',
    },
  })
  .post('/literature/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LiteratureModel.postLiteratureSearchQuery,
    body: LiteratureModel.postLiteratureSearchBody,
    response: { 200: 'LiteratureBaseResponse' },
    detail: {
      tags: ['Literature'],
      description: 'Searching literature',
      operationId: 'postLiteratureSearch',
    },
  })
