import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  ErrorSchema,
  GenderSchema,
  MagazineBaseSchema,
  MagazineBaseResponseSchema,
  MagazineFullSchema,
  MagazineFullResponseSchema,
  MagazineSeriesBaseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  StaffBaseSchema,
} from '../../components/schemas'
import { MagazineModel } from './model'

export const magazine = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MagazineBase: MagazineBaseSchema,
    MagazineBaseResponse: MagazineBaseResponseSchema,
    MagazineFull: MagazineFullSchema,
    MagazineFullResponse: MagazineFullResponseSchema,
    MagazineSeriesBase: MagazineSeriesBaseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    StaffBase: StaffBaseSchema,
  })
  .get('/magazine', ({ query }) => { throw new Error('Not implemented') }, {
    query: MagazineModel.getMagazineQuery,
    response: { 200: 'MagazineFullResponse', default: 'Error' },
    detail: {
      tags: ['Magazine'],
      description: 'Retrival of a single magazine',
      operationId: 'getMagazine',
    },
  })
  .get('/magazine/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: MagazineModel.getMagazineSearchQuery,
    response: { 200: 'MagazineBaseResponse', default: 'Error' },
    detail: {
      tags: ['Magazine'],
      description: 'Pagination over magazines',
      operationId: 'getMagazineSearch',
    },
  })
  .post('/magazine/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MagazineModel.postMagazineSearchQuery,
    body: MagazineModel.postMagazineSearchBody,
    response: { 200: 'MagazineBaseResponse' },
    detail: {
      tags: ['Magazine'],
      description: 'Searching magazines',
      operationId: 'postMagazineSearch',
    },
  })
