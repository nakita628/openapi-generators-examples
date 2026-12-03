import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OrganizationBaseSchema,
  OrganizationHeaderSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SpacecraftBaseSchema,
  SpacecraftClassBaseSchema,
  SpacecraftClassBaseResponseSchema,
  SpacecraftClassFullSchema,
  SpacecraftClassFullResponseSchema,
  SpacecraftClassHeaderSchema,
  SpacecraftTypeSchema,
  SpeciesHeaderSchema,
} from '../../components/schemas'
import { SpacecraftclassModel } from './model'

export const spacecraftclass = new Elysia()
  .model({
    Error: ErrorSchema,
    OrganizationBase: OrganizationBaseSchema,
    OrganizationHeader: OrganizationHeaderSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SpacecraftBase: SpacecraftBaseSchema,
    SpacecraftClassBase: SpacecraftClassBaseSchema,
    SpacecraftClassBaseResponse: SpacecraftClassBaseResponseSchema,
    SpacecraftClassFull: SpacecraftClassFullSchema,
    SpacecraftClassFullResponse: SpacecraftClassFullResponseSchema,
    SpacecraftClassHeader: SpacecraftClassHeaderSchema,
    SpacecraftType: SpacecraftTypeSchema,
    SpeciesHeader: SpeciesHeaderSchema,
  })
  .get('/spacecraftClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacecraftclassModel.getSpacecraftClassQuery,
    response: { 200: 'SpacecraftClassFullResponse', default: 'Error' },
    detail: {
      tags: ['SpacecraftClass'],
      description: 'Retrival of a single spacecraft class',
      operationId: 'getSpacecraftClass',
    },
  })
  .get('/spacecraftClass/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacecraftclassModel.getSpacecraftClassSearchQuery,
    response: { 200: 'SpacecraftClassBaseResponse', default: 'Error' },
    detail: {
      tags: ['SpacecraftClass'],
      description: 'Pagination over spacecraft classes',
      operationId: 'getSpacecraftClassSearch',
    },
  })
  .post('/spacecraftClass/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SpacecraftclassModel.postSpacecraftClassSearchQuery,
    body: SpacecraftclassModel.postSpacecraftClassSearchBody,
    response: { 200: 'SpacecraftClassBaseResponse' },
    detail: {
      tags: ['SpacecraftClass'],
      description: 'Searching spacecraft classes',
      operationId: 'postSpacecraftClassSearch',
    },
  })
