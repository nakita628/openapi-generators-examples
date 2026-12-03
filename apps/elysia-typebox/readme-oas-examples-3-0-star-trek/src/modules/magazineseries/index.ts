import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  ErrorSchema,
  GenderSchema,
  MagazineBaseSchema,
  MagazineSeriesBaseSchema,
  MagazineSeriesBaseResponseSchema,
  MagazineSeriesFullSchema,
  MagazineSeriesFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  StaffBaseSchema,
} from '../../components/schemas'
import { MagazineseriesModel } from './model'

export const magazineseries = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MagazineBase: MagazineBaseSchema,
    MagazineSeriesBase: MagazineSeriesBaseSchema,
    MagazineSeriesBaseResponse: MagazineSeriesBaseResponseSchema,
    MagazineSeriesFull: MagazineSeriesFullSchema,
    MagazineSeriesFullResponse: MagazineSeriesFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    StaffBase: StaffBaseSchema,
  })
  .get('/magazineSeries', ({ query }) => { throw new Error('Not implemented') }, {
    query: MagazineseriesModel.getMagazineSeriesQuery,
    response: { 200: 'MagazineSeriesFullResponse', default: 'Error' },
    detail: {
      tags: ['MagazineSeries'],
      description: 'Retrival of a single magazine series',
      operationId: 'getMagazineSeries',
    },
  })
  .get('/magazineSeries/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: MagazineseriesModel.getMagazineSeriesSearchQuery,
    response: { 200: 'MagazineSeriesBaseResponse', default: 'Error' },
    detail: {
      tags: ['MagazineSeries'],
      description: 'Pagination over magazine series',
      operationId: 'getMagazineSeriesSearch',
    },
  })
  .post('/magazineSeries/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MagazineseriesModel.postMagazineSeriesSearchQuery,
    body: MagazineseriesModel.postMagazineSeriesSearchBody,
    response: { 200: 'MagazineSeriesBaseResponse' },
    detail: {
      tags: ['MagazineSeries'],
      description: 'Searching magazine series',
      operationId: 'postMagazineSeriesSearch',
    },
  })
