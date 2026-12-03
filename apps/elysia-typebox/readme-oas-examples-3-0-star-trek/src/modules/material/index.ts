import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MaterialBaseSchema,
  MaterialBaseResponseSchema,
  MaterialFullSchema,
  MaterialFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { MaterialModel } from './model'

export const material = new Elysia()
  .model({
    Error: ErrorSchema,
    MaterialBase: MaterialBaseSchema,
    MaterialBaseResponse: MaterialBaseResponseSchema,
    MaterialFull: MaterialFullSchema,
    MaterialFullResponse: MaterialFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/material', ({ query }) => { throw new Error('Not implemented') }, {
    query: MaterialModel.getMaterialQuery,
    response: { 200: 'MaterialFullResponse', default: 'Error' },
    detail: {
      tags: ['Material'],
      description: 'Retrival of a single material',
      operationId: 'getMaterial',
    },
  })
  .get('/material/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: MaterialModel.getMaterialSearchQuery,
    response: { 200: 'MaterialBaseResponse', default: 'Error' },
    detail: {
      tags: ['Material'],
      description: 'Pagination over materials',
      operationId: 'getMaterialSearch',
    },
  })
  .post('/material/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MaterialModel.postMaterialSearchQuery,
    body: MaterialModel.postMaterialSearchBody,
    response: { 200: 'MaterialBaseResponse' },
    detail: {
      tags: ['Material'],
      description: 'Searching materials',
      operationId: 'postMaterialSearch',
    },
  })
