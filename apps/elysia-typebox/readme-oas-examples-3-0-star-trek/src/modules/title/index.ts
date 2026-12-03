import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  TitleBaseSchema,
  TitleBaseResponseSchema,
  TitleFullSchema,
  TitleFullResponseSchema,
} from '../../components/schemas'
import { TitleModel } from './model'

export const title = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    TitleBase: TitleBaseSchema,
    TitleBaseResponse: TitleBaseResponseSchema,
    TitleFull: TitleFullSchema,
    TitleFullResponse: TitleFullResponseSchema,
  })
  .get('/title', ({ query }) => { throw new Error('Not implemented') }, {
    query: TitleModel.getTitleQuery,
    response: { 200: 'TitleFullResponse', default: 'Error' },
    detail: { tags: ['Title'], description: 'Retrival of a single title', operationId: 'getTitle' },
  })
  .get('/title/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: TitleModel.getTitleSearchQuery,
    response: { 200: 'TitleBaseResponse', default: 'Error' },
    detail: {
      tags: ['Title'],
      description: 'Pagination over titles',
      operationId: 'getTitleSearch',
    },
  })
  .post('/title/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TitleModel.postTitleSearchQuery,
    body: TitleModel.postTitleSearchBody,
    response: { 200: 'TitleBaseResponse' },
    detail: { tags: ['Title'], description: 'Searching titles', operationId: 'postTitleSearch' },
  })
