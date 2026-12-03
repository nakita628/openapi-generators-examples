import { Elysia } from 'elysia'
import {
  ElementBaseSchema,
  ElementBaseResponseSchema,
  ElementFullSchema,
  ElementFullResponseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { ElementModel } from './model'

export const element = new Elysia()
  .model({
    ElementBase: ElementBaseSchema,
    ElementBaseResponse: ElementBaseResponseSchema,
    ElementFull: ElementFullSchema,
    ElementFullResponse: ElementFullResponseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/element', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElementModel.getElementQuery,
    response: { 200: 'ElementFullResponse', default: 'Error' },
    detail: {
      tags: ['Element'],
      description: 'Retrival of a single element',
      operationId: 'getElement',
    },
  })
  .get('/element/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElementModel.getElementSearchQuery,
    response: { 200: 'ElementBaseResponse', default: 'Error' },
    detail: {
      tags: ['Element'],
      description: 'Pagination over elements',
      operationId: 'getElementSearch',
    },
  })
  .post('/element/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ElementModel.postElementSearchQuery,
    body: ElementModel.postElementSearchBody,
    response: { 200: 'ElementBaseResponse' },
    detail: {
      tags: ['Element'],
      description: 'Searching elements',
      operationId: 'postElementSearch',
    },
  })
