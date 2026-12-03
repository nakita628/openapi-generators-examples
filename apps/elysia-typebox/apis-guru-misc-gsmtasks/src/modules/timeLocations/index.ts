import { Elysia, t } from 'elysia'
import {
  LocationSchema,
  LocationTypeEnumSchema,
  TimeLocationSchema,
  TimeLocationStateEnumSchema,
} from '../../components/schemas'
import { TimeLocationsModel } from './model'

export const timeLocations = new Elysia()
  .model({
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    TimeLocation: TimeLocationSchema,
    TimeLocationStateEnum: TimeLocationStateEnumSchema,
  })
  .get('/time_locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeLocationsModel.time_locations_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['time_locations'],
      operationId: 'time_locations_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/time_locations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TimeLocationsModel.time_locations_createQuery,
    body: 'TimeLocation',
    response: { 201: t.Void() },
    detail: {
      tags: ['time_locations'],
      operationId: 'time_locations_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/time_locations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeLocationsModel.time_locations_retrieveParams,
    query: TimeLocationsModel.time_locations_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['time_locations'],
      operationId: 'time_locations_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
