import { Elysia } from 'elysia'
import {
  CustomSchema,
  IdReadOnlySchema,
  LabelSchema,
  LocationSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .model({
    Custom: CustomSchema,
    IdReadOnly: IdReadOnlySchema,
    Label: LabelSchema,
    Location: LocationSchema,
    Metadata: MetadataSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.getLocationsQuery,
    response: { 200: LocationsModel.getLocationsResponse200 },
    detail: { tags: ['locations'], summary: 'Get all locations', operationId: 'getLocations' },
  })
  .post('/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Location',
    response: { 201: 'ResponseDefaultResource' },
    detail: { tags: ['locations'], summary: 'Create location', operationId: 'addLocation' },
  })
  .get('/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.getLocationByIdParams,
    response: { 200: 'Location' },
    detail: { tags: ['locations'], summary: 'Get location', operationId: 'getLocationById' },
  })
  .put('/locations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.updateLocationParams,
    body: 'Location',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['locations'],
      summary: 'Update existing location',
      operationId: 'updateLocation',
    },
  })
  .delete('/locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.deleteLocationParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['locations'], summary: 'Delete location', operationId: 'deleteLocation' },
  })
