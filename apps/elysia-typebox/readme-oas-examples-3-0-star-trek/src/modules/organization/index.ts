import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  OrganizationBaseSchema,
  OrganizationBaseResponseSchema,
  OrganizationFullSchema,
  OrganizationFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    OrganizationBase: OrganizationBaseSchema,
    OrganizationBaseResponse: OrganizationBaseResponseSchema,
    OrganizationFull: OrganizationFullSchema,
    OrganizationFullResponse: OrganizationFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/organization', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationModel.getOrganizationQuery,
    response: { 200: 'OrganizationFullResponse', default: 'Error' },
    detail: {
      tags: ['Organization'],
      description: 'Retrival of a single organization',
      operationId: 'getOrganization',
    },
  })
  .get('/organization/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationModel.getOrganizationSearchQuery,
    response: { 200: 'OrganizationBaseResponse', default: 'Error' },
    detail: {
      tags: ['Organization'],
      description: 'Pagination over organizations',
      operationId: 'getOrganizationSearch',
    },
  })
  .post('/organization/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OrganizationModel.postOrganizationSearchQuery,
    body: OrganizationModel.postOrganizationSearchBody,
    response: { 200: 'OrganizationBaseResponse' },
    detail: {
      tags: ['Organization'],
      description: 'Searching organizations',
      operationId: 'postOrganizationSearch',
    },
  })
