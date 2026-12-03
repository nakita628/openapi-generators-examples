import { Elysia } from 'elysia'
import { CountryModel } from './model'

export const country = new Elysia()
  .get('/country', ({ query }) => { throw new Error('Not implemented') }, {
    query: CountryModel.getLatestCountryDataByNameQuery,
    response: { 200: CountryModel.getLatestCountryDataByNameResponse200 },
    detail: {
      tags: ['Country'],
      summary: 'getLatestCountryDataByName',
      description:
        'Get latest data for specific country. Country name and format are in parametars.',
      operationId: 'getLatestCountryDataByName',
    },
  })
  .get('/country/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: CountryModel.getLatestAllCountriesQuery,
    response: { 200: CountryModel.getLatestAllCountriesResponse200 },
    detail: {
      tags: ['Country'],
      summary: 'getLatestAllCountries',
      description: 'Get latest data from all countries.',
      operationId: 'getLatestAllCountries',
    },
  })
  .get('/country/code', ({ query }) => { throw new Error('Not implemented') }, {
    query: CountryModel.getLatestCountryDataByCodeQuery,
    response: { 200: CountryModel.getLatestCountryDataByCodeResponse200 },
    detail: {
      tags: ['Country'],
      summary: 'getLatestCountryDataByCode',
      description:
        'Get latest data for specific country. Country code and format are in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type.',
      operationId: 'getLatestCountryDataByCode',
    },
  })
