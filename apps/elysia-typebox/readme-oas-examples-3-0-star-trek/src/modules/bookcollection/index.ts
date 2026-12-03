import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  BookBaseSchema,
  BookCollectionBaseSchema,
  BookCollectionBaseResponseSchema,
  BookCollectionFullSchema,
  BookCollectionFullResponseSchema,
  BookSeriesBaseSchema,
  CharacterBaseSchema,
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
import { BookcollectionModel } from './model'

export const bookcollection = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    BookBase: BookBaseSchema,
    BookCollectionBase: BookCollectionBaseSchema,
    BookCollectionBaseResponse: BookCollectionBaseResponseSchema,
    BookCollectionFull: BookCollectionFullSchema,
    BookCollectionFullResponse: BookCollectionFullResponseSchema,
    BookSeriesBase: BookSeriesBaseSchema,
    CharacterBase: CharacterBaseSchema,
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
  .get('/bookCollection', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookcollectionModel.getBookCollectionQuery,
    response: { 200: 'BookCollectionFullResponse', default: 'Error' },
    detail: {
      tags: ['BookCollection'],
      description: 'Retrival of a single book collection',
      operationId: 'getBookCollection',
    },
  })
  .get('/bookCollection/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookcollectionModel.getBookCollectionSearchQuery,
    response: { 200: 'BookCollectionBaseResponse', default: 'Error' },
    detail: {
      tags: ['BookCollection'],
      description: 'Pagination over book collections',
      operationId: 'getBookCollectionSearch',
    },
  })
  .post('/bookCollection/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BookcollectionModel.postBookCollectionSearchQuery,
    body: BookcollectionModel.postBookCollectionSearchBody,
    response: { 200: 'BookCollectionBaseResponse' },
    detail: {
      tags: ['BookCollection'],
      description: 'Searching book collections',
      operationId: 'postBookCollectionSearch',
    },
  })
