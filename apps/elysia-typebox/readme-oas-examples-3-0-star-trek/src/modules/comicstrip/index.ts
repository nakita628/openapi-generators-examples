import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ComicSeriesBaseSchema,
  ComicStripBaseSchema,
  ComicStripBaseResponseSchema,
  ComicStripFullSchema,
  ComicStripFullResponseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  StaffBaseSchema,
} from '../../components/schemas'
import { ComicstripModel } from './model'

export const comicstrip = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    ComicSeriesBase: ComicSeriesBaseSchema,
    ComicStripBase: ComicStripBaseSchema,
    ComicStripBaseResponse: ComicStripBaseResponseSchema,
    ComicStripFull: ComicStripFullSchema,
    ComicStripFullResponse: ComicStripFullResponseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    StaffBase: StaffBaseSchema,
  })
  .get('/comicStrip', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComicstripModel.getComicStripQuery,
    response: { 200: 'ComicStripFullResponse', default: 'Error' },
    detail: {
      tags: ['ComicStrip'],
      description: 'Retrival of a single comic strip',
      operationId: 'getComicStrip',
    },
  })
  .get('/comicStrip/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComicstripModel.getComicStripSearchQuery,
    response: { 200: 'ComicStripBaseResponse', default: 'Error' },
    detail: {
      tags: ['ComicStrip'],
      description: 'Pagination over comic strips',
      operationId: 'getComicStripSearch',
    },
  })
  .post('/comicStrip/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ComicstripModel.postComicStripSearchQuery,
    body: ComicstripModel.postComicStripSearchBody,
    response: { 200: 'ComicStripBaseResponse' },
    detail: {
      tags: ['ComicStrip'],
      description: 'Searching comic strips',
      operationId: 'postComicStripSearch',
    },
  })
