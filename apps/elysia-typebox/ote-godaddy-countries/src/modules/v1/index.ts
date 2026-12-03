import { Elysia } from 'elysia'
import {
  ArrayOfCountrySchema,
  ArrayOfCountrySummarySchema,
  CountrySchema,
  CountrySummarySchema,
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
  StateSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ArrayOfCountry: ArrayOfCountrySchema,
    ArrayOfCountrySummary: ArrayOfCountrySummarySchema,
    Country: CountrySchema,
    CountrySummary: CountrySummarySchema,
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
    State: StateSchema,
  })
  .get('/v1/countries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCountriesQuery,
    response: { 200: 'ArrayOfCountrySummary', 422: 'Error', 429: 'ErrorLimit', 500: 'Error' },
    detail: {
      tags: ['v1'],
      summary: 'Retrieves summary country information for the provided marketId and filters',
      description: 'Authorization is not required',
      operationId: 'getCountries',
    },
  })
  .get('/v1/countries/:countryKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCountryParams,
    query: V1Model.getCountryQuery,
    response: {
      200: 'ArrayOfCountry',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieves country and summary state information for provided countryKey',
      description: 'Authorization is not required',
      operationId: 'getCountry',
    },
  })
