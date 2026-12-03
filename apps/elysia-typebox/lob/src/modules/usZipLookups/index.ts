import { Elysia } from 'elysia'
import {
  CitySchema,
  CityNoDescriptionSchema,
  CountySchema,
  CountyFipsSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  StateSchema,
  ZipSchema,
  Zip5Schema,
  ZipCodeTypeSchema,
  ZipIdSchema,
  ZipLookupCitySchema,
} from '../../components/schemas'
import { UsZipLookupsModel } from './model'

export const usZipLookups = new Elysia()
  .model({
    City: CitySchema,
    CityNoDescription: CityNoDescriptionSchema,
    County: CountySchema,
    CountyFips: CountyFipsSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    State: StateSchema,
    Zip: ZipSchema,
    Zip5: Zip5Schema,
    ZipCodeType: ZipCodeTypeSchema,
    ZipId: ZipIdSchema,
    ZipLookupCity: ZipLookupCitySchema,
  })
  .post('/us_zip_lookups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Zip5',
    response: { 200: 'Zip', default: 'Error' },
    detail: {
      tags: ['Zip Lookups'],
      summary: 'Lookups',
      description: 'Returns information about a ZIP code',
      operationId: 'zip_lookup',
    },
  })
