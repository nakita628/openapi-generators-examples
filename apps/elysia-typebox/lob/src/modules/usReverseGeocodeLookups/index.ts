import { Elysia } from 'elysia'
import {
  AddressesSchema,
  ComponentsSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  LocationSchema,
  LocationAnalysisSchema,
  ReverseGeocodeSchema,
  ReverseGeocodeIdSchema,
  ZipCodePlus4Schema,
} from '../../components/schemas'
import { UsReverseGeocodeLookupsModel } from './model'

export const usReverseGeocodeLookups = new Elysia()
  .model({
    Addresses: AddressesSchema,
    Components: ComponentsSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    Location: LocationSchema,
    LocationAnalysis: LocationAnalysisSchema,
    ReverseGeocode: ReverseGeocodeSchema,
    ReverseGeocodeId: ReverseGeocodeIdSchema,
    ZipCodePlus4: ZipCodePlus4Schema,
  })
  .post('/us_reverse_geocode_lookups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsReverseGeocodeLookupsModel.reverse_geocode_lookupQuery,
    body: 'Location',
    response: { 200: 'ReverseGeocode', default: 'Error' },
    detail: {
      tags: ['Reverse Geocode Lookups'],
      summary: 'Reverse Geocode Lookup',
      description: 'Reverse geocode a valid US location with a live API key.',
      operationId: 'reverse_geocode_lookup',
    },
  })
