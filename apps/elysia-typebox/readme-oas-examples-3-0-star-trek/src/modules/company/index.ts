import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  CompanyBaseResponseSchema,
  CompanyFullSchema,
  CompanyFullResponseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { CompanyModel } from './model'

export const company = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    CompanyBaseResponse: CompanyBaseResponseSchema,
    CompanyFull: CompanyFullSchema,
    CompanyFullResponse: CompanyFullResponseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/company', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyQuery,
    response: { 200: 'CompanyFullResponse', default: 'Error' },
    detail: {
      tags: ['Company'],
      description: 'Retrival of a single company',
      operationId: 'getCompany',
    },
  })
  .get('/company/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanySearchQuery,
    response: { 200: 'CompanyBaseResponse', default: 'Error' },
    detail: {
      tags: ['Company'],
      description: 'Pagination over companies',
      operationId: 'getCompanySearch',
    },
  })
  .post('/company/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.postCompanySearchQuery,
    body: CompanyModel.postCompanySearchBody,
    response: { 200: 'CompanyBaseResponse' },
    detail: {
      tags: ['Company'],
      description: 'Searching companies',
      operationId: 'postCompanySearch',
    },
  })
