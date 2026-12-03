import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CurrencyCodeSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  PriceBasedShippingRateSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ShippingZoneSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { ShippingZonesModel } from './model'

export const shippingZones = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CurrencyCode: CurrencyCodeSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    PriceBasedShippingRate: PriceBasedShippingRateSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ShippingZone: ShippingZoneSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/shipping-zones', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShippingZonesModel.GetShippingZoneCollectionQuery,
    headers: ShippingZonesModel.GetShippingZoneCollectionHeaders,
    response: {
      200: ShippingZonesModel.GetShippingZoneCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Shipping Zones'],
      summary: 'Retrieve a list of shipping zones',
      description: 'Retrieve a list of shipping zones.\n',
      operationId: 'GetShippingZoneCollection',
    },
  })
  .post('/shipping-zones', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShippingZonesModel.PostShippingZoneHeaders,
    body: 'ShippingZone',
    response: { 201: 'ShippingZone', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Shipping Zones'],
      summary: 'Create a Shipping Zone',
      description: 'Create a Shipping Zone.\n',
      operationId: 'PostShippingZone',
    },
  })
  .get('/shipping-zones/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShippingZonesModel.GetShippingZoneParams,
    headers: ShippingZonesModel.GetShippingZoneHeaders,
    response: { 200: 'ShippingZone', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Shipping Zones'],
      summary: 'Retrieve a shipping zone',
      description: 'Retrieve a shipping zone with specified identifier string.\n',
      operationId: 'GetShippingZone',
    },
  })
  .put('/shipping-zones/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShippingZonesModel.PutShippingZoneParams,
    headers: ShippingZonesModel.PutShippingZoneHeaders,
    body: 'ShippingZone',
    response: {
      200: 'ShippingZone',
      201: 'ShippingZone',
      401: 'Error',
      403: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Shipping Zones'],
      summary: 'Create a shipping zone with predefined ID',
      description: 'Create a shipping zone with predefined identifier string.\n',
      operationId: 'PutShippingZone',
    },
  })
  .delete('/shipping-zones/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShippingZonesModel.DeleteShippingZoneParams,
    headers: ShippingZonesModel.DeleteShippingZoneHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Shipping Zones'],
      summary: 'Delete a shipping zone',
      description: 'Delete a shipping zone with predefined identifier string.\n',
      operationId: 'DeleteShippingZone',
    },
  })
