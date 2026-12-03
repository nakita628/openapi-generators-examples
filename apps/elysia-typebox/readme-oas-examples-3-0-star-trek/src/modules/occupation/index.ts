import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  OccupationBaseSchema,
  OccupationBaseResponseSchema,
  OccupationFullSchema,
  OccupationFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { OccupationModel } from './model'

export const occupation = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    OccupationBase: OccupationBaseSchema,
    OccupationBaseResponse: OccupationBaseResponseSchema,
    OccupationFull: OccupationFullSchema,
    OccupationFullResponse: OccupationFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/occupation', ({ query }) => { throw new Error('Not implemented') }, {
    query: OccupationModel.getOccupationQuery,
    response: { 200: 'OccupationFullResponse', default: 'Error' },
    detail: {
      tags: ['Occupation'],
      description: 'Retrival of a single occupation',
      operationId: 'getOccupation',
    },
  })
  .get('/occupation/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: OccupationModel.getOccupationSearchQuery,
    response: { 200: 'OccupationBaseResponse', default: 'Error' },
    detail: {
      tags: ['Occupation'],
      description: 'Pagination over occupations',
      operationId: 'getOccupationSearch',
    },
  })
  .post('/occupation/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OccupationModel.postOccupationSearchQuery,
    body: OccupationModel.postOccupationSearchBody,
    response: { 200: 'OccupationBaseResponse' },
    detail: {
      tags: ['Occupation'],
      description: 'Searching occupations',
      operationId: 'postOccupationSearch',
    },
  })
