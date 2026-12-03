import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  BookBaseSchema,
  BookBaseResponseSchema,
  BookCollectionBaseSchema,
  BookFullSchema,
  BookFullResponseSchema,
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
import { BookModel } from './model'

export const book = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    BookBase: BookBaseSchema,
    BookBaseResponse: BookBaseResponseSchema,
    BookCollectionBase: BookCollectionBaseSchema,
    BookFull: BookFullSchema,
    BookFullResponse: BookFullResponseSchema,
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
  .get('/book', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookModel.getBookQuery,
    response: { 200: 'BookFullResponse', default: 'Error' },
    detail: { tags: ['Book'], description: 'Retrival of a single book', operationId: 'getBook' },
  })
  .get('/book/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookModel.getBookSearchQuery,
    response: { 200: 'BookBaseResponse', default: 'Error' },
    detail: { tags: ['Book'], description: 'Pagination over books', operationId: 'getBookSearch' },
  })
  .post('/book/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BookModel.postBookSearchQuery,
    body: BookModel.postBookSearchBody,
    response: { 200: 'BookBaseResponse' },
    detail: { tags: ['Book'], description: 'Searching books', operationId: 'postBookSearch' },
  })
