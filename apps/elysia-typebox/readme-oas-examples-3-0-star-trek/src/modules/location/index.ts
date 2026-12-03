import { Elysia } from 'elysia'
import {
  ErrorSchema,
  LocationBaseSchema,
  LocationBaseResponseSchema,
  LocationFullSchema,
  LocationFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { LocationModel } from './model'

export const location = new Elysia()
  .model({
    Error: ErrorSchema,
    LocationBase: LocationBaseSchema,
    LocationBaseResponse: LocationBaseResponseSchema,
    LocationFull: LocationFullSchema,
    LocationFullResponse: LocationFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/location', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationModel.getLocationQuery,
    response: { 200: 'LocationFullResponse', default: 'Error' },
    detail: {
      tags: ['Location'],
      description: 'Retrival of a single location',
      operationId: 'getLocation',
    },
  })
  .get('/location/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationModel.getLocationSearchQuery,
    response: { 200: 'LocationBaseResponse', default: 'Error' },
    detail: {
      tags: ['Location'],
      description: 'Pagination over locations',
      operationId: 'getLocationSearch',
    },
  })
  .post('/location/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LocationModel.postLocationSearchQuery,
    body: LocationModel.postLocationSearchBody,
    response: { 200: 'LocationBaseResponse' },
    detail: {
      tags: ['Location'],
      description: 'Searching locations',
      operationId: 'postLocationSearch',
    },
  })
