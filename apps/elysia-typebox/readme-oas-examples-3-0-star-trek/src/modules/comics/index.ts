import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ComicCollectionBaseSchema,
  ComicSeriesBaseSchema,
  ComicsBaseSchema,
  ComicsBaseResponseSchema,
  ComicsFullSchema,
  ComicsFullResponseSchema,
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
import { ComicsModel } from './model'

export const comics = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    ComicCollectionBase: ComicCollectionBaseSchema,
    ComicSeriesBase: ComicSeriesBaseSchema,
    ComicsBase: ComicsBaseSchema,
    ComicsBaseResponse: ComicsBaseResponseSchema,
    ComicsFull: ComicsFullSchema,
    ComicsFullResponse: ComicsFullResponseSchema,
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
  .get('/comics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComicsModel.getComicsQuery,
    response: { 200: 'ComicsFullResponse', default: 'Error' },
    detail: {
      tags: ['Comics'],
      description: 'Retrival of a single comics',
      operationId: 'getComics',
    },
  })
  .get('/comics/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComicsModel.getComicsSearchQuery,
    response: { 200: 'ComicsBaseResponse', default: 'Error' },
    detail: {
      tags: ['Comics'],
      description: 'Pagination over comics',
      operationId: 'getComicsSearch',
    },
  })
  .post('/comics/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ComicsModel.postComicsSearchQuery,
    body: ComicsModel.postComicsSearchBody,
    response: { 200: 'ComicsBaseResponse' },
    detail: { tags: ['Comics'], description: 'Searching comics', operationId: 'postComicsSearch' },
  })
