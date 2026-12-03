import { Elysia } from 'elysia'
import {
  AstronomicalObjectBaseSchema,
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullSchema,
  AstronomicalObjectFullResponseSchema,
  AstronomicalObjectHeaderSchema,
  AstronomicalObjectTypeSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { AstronomicalobjectModel } from './model'

export const astronomicalobject = new Elysia()
  .model({
    AstronomicalObjectBase: AstronomicalObjectBaseSchema,
    AstronomicalObjectBaseResponse: AstronomicalObjectBaseResponseSchema,
    AstronomicalObjectFull: AstronomicalObjectFullSchema,
    AstronomicalObjectFullResponse: AstronomicalObjectFullResponseSchema,
    AstronomicalObjectHeader: AstronomicalObjectHeaderSchema,
    AstronomicalObjectType: AstronomicalObjectTypeSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/astronomicalObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: AstronomicalobjectModel.getAstronomicalObjectQuery,
    response: { 200: 'AstronomicalObjectFullResponse', default: 'Error' },
    detail: {
      tags: ['AstronomicalObject'],
      description: 'Retrival of a single astronomical object',
      operationId: 'getAstronomicalObject',
    },
  })
  .get('/astronomicalObject/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: AstronomicalobjectModel.getAstronomicalObjectSearchQuery,
    response: { 200: 'AstronomicalObjectBaseResponse', default: 'Error' },
    detail: {
      tags: ['AstronomicalObject'],
      description: 'Pagination over astronomical objects',
      operationId: 'getAstronomicalObjectSearch',
    },
  })
  .post('/astronomicalObject/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AstronomicalobjectModel.postAstronomicalObjectSearchQuery,
    body: AstronomicalobjectModel.postAstronomicalObjectSearchBody,
    response: { 200: 'AstronomicalObjectBaseResponse' },
    detail: {
      tags: ['AstronomicalObject'],
      description: 'Searching astronomical objects',
      operationId: 'postAstronomicalObjectSearch',
    },
  })
