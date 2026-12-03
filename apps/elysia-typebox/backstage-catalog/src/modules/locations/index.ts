import { Elysia, t } from 'elysia'
import {
  EntitySchema,
  EntityLinkSchema,
  EntityMetaSchema,
  EntityRelationSchema,
  ErrorSchema,
  JsonObjectSchema,
  LocationSchema,
  LocationInputSchema,
  LocationsQueryResponseSchema,
  MapStringStringSchema,
} from '../../components/schemas'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .model({
    Entity: EntitySchema,
    EntityLink: EntityLinkSchema,
    EntityMeta: EntityMetaSchema,
    EntityRelation: EntityRelationSchema,
    Error: ErrorSchema,
    JsonObject: JsonObjectSchema,
    Location: LocationSchema,
    LocationInput: LocationInputSchema,
    LocationsQueryResponse: LocationsQueryResponseSchema,
    MapStringString: MapStringStringSchema,
  })
  .get('/locations', () => { throw new Error('Not implemented') }, {
    response: { 200: LocationsModel.GetLocationsResponse200, default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Get all locations',
      operationId: 'GetLocations',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/locations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.CreateLocationQuery,
    body: LocationsModel.CreateLocationBody,
    response: { 201: LocationsModel.CreateLocationResponse201, 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Create a location for a given target.',
      operationId: 'CreateLocation',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/locations/by-query', ({ body }) => { throw new Error('Not implemented') }, {
    body: LocationsModel.GetLocationsByQueryBody,
    response: { 200: 'LocationsQueryResponse', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Query for locations',
      operationId: 'GetLocationsByQuery',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.GetLocationParams,
    response: { 200: 'Location', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Get a location by id.',
      operationId: 'GetLocation',
      security: [{}, { JWT: [] }],
    },
  })
  .put('/locations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.UpdateLocationParams,
    body: 'LocationInput',
    response: { 200: 'Location', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Update the type and target of an existing location by id.',
      operationId: 'UpdateLocation',
      security: [{}, { JWT: [] }],
    },
  })
  .delete('/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.DeleteLocationParams,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Delete a location by id.',
      operationId: 'DeleteLocation',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/locations/by-entity/:kind/:namespace/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.getLocationByEntityParams,
    response: { 200: 'Location', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Get a location for entity.',
      operationId: 'getLocationByEntity',
      security: [{}, { JWT: [] }],
    },
  })
