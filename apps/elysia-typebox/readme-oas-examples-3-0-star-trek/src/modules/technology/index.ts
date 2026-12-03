import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  TechnologyBaseSchema,
  TechnologyBaseResponseSchema,
  TechnologyFullSchema,
  TechnologyFullResponseSchema,
} from '../../components/schemas'
import { TechnologyModel } from './model'

export const technology = new Elysia()
  .model({
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    TechnologyBase: TechnologyBaseSchema,
    TechnologyBaseResponse: TechnologyBaseResponseSchema,
    TechnologyFull: TechnologyFullSchema,
    TechnologyFullResponse: TechnologyFullResponseSchema,
  })
  .get('/technology', ({ query }) => { throw new Error('Not implemented') }, {
    query: TechnologyModel.getTechnologyQuery,
    response: { 200: 'TechnologyFullResponse', default: 'Error' },
    detail: {
      tags: ['Technology'],
      description: 'Retrival of a single technology',
      operationId: 'getTechnology',
    },
  })
  .get('/technology/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: TechnologyModel.getTechnologySearchQuery,
    response: { 200: 'TechnologyBaseResponse', default: 'Error' },
    detail: {
      tags: ['Technology'],
      description: 'Pagination over technology',
      operationId: 'getTechnologySearch',
    },
  })
  .post('/technology/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TechnologyModel.postTechnologySearchQuery,
    body: TechnologyModel.postTechnologySearchBody,
    response: { 200: 'TechnologyBaseResponse' },
    detail: {
      tags: ['Technology'],
      description: 'Searching technology',
      operationId: 'postTechnologySearch',
    },
  })
