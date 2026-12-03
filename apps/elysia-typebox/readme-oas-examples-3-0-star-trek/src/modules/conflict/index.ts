import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ConflictBaseSchema,
  ConflictBaseResponseSchema,
  ConflictFullSchema,
  ConflictFullResponseSchema,
  ErrorSchema,
  GenderSchema,
  LocationBaseSchema,
  MaritalStatusSchema,
  OrganizationBaseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { ConflictModel } from './model'

export const conflict = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    ConflictBase: ConflictBaseSchema,
    ConflictBaseResponse: ConflictBaseResponseSchema,
    ConflictFull: ConflictFullSchema,
    ConflictFullResponse: ConflictFullResponseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    LocationBase: LocationBaseSchema,
    MaritalStatus: MaritalStatusSchema,
    OrganizationBase: OrganizationBaseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/conflict', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConflictModel.getConflictQuery,
    response: { 200: 'ConflictFullResponse', default: 'Error' },
    detail: {
      tags: ['Conflict'],
      description: 'Retrival of a single conflict',
      operationId: 'getConflict',
    },
  })
  .get('/conflict/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConflictModel.getConflictSearchQuery,
    response: { 200: 'ConflictBaseResponse', default: 'Error' },
    detail: {
      tags: ['Conflict'],
      description: 'Pagination over conflicts',
      operationId: 'getConflictSearch',
    },
  })
  .post('/conflict/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ConflictModel.postConflictSearchQuery,
    body: ConflictModel.postConflictSearchBody,
    response: { 200: 'ConflictBaseResponse' },
    detail: {
      tags: ['Conflict'],
      description: 'Searching conflicts',
      operationId: 'postConflictSearch',
    },
  })
