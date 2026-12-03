import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ComicCollectionBaseSchema,
  ComicCollectionBaseResponseSchema,
  ComicCollectionFullSchema,
  ComicCollectionFullResponseSchema,
  ComicSeriesBaseSchema,
  ComicsBaseSchema,
  CompanyBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  StaffBaseSchema,
} from '../../components/schemas'
import { ComiccollectionModel } from './model'

export const comiccollection = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    ComicCollectionBase: ComicCollectionBaseSchema,
    ComicCollectionBaseResponse: ComicCollectionBaseResponseSchema,
    ComicCollectionFull: ComicCollectionFullSchema,
    ComicCollectionFullResponse: ComicCollectionFullResponseSchema,
    ComicSeriesBase: ComicSeriesBaseSchema,
    ComicsBase: ComicsBaseSchema,
    CompanyBase: CompanyBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    Reference: ReferenceSchema,
    ReferenceType: ReferenceTypeSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    StaffBase: StaffBaseSchema,
  })
  .get('/comicCollection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComiccollectionModel.getComicCollectionQuery,
    response: { 200: 'ComicCollectionFullResponse', default: 'Error' },
    detail: {
      tags: ['ComicCollection'],
      description: 'Retrival of a single comic collection',
      operationId: 'getComicCollection',
    },
  })
  .get('/comicCollection/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComiccollectionModel.getComicCollectionSearchQuery,
    response: { 200: 'ComicCollectionBaseResponse', default: 'Error' },
    detail: {
      tags: ['ComicCollection'],
      description: 'Pagination over comic collections',
      operationId: 'getComicCollectionSearch',
    },
  })
  .post('/comicCollection/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ComiccollectionModel.postComicCollectionSearchQuery,
    body: ComiccollectionModel.postComicCollectionSearchBody,
    response: { 200: 'ComicCollectionBaseResponse' },
    detail: {
      tags: ['ComicCollection'],
      description: 'Searching comic collections',
      operationId: 'postComicCollectionSearch',
    },
  })
