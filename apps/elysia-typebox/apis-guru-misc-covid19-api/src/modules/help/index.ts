import { Elysia } from 'elysia'
import { HelpModel } from './model'

export const help = new Elysia().get('/help/countries', ({ query }) => { throw new Error('Not implemented') }, {
  query: HelpModel.getListOfCountriesQuery,
  response: { 200: HelpModel.getListOfCountriesResponse200 },
  detail: {
    tags: ['Help'],
    summary: 'getListOfCountries',
    description: 'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
    operationId: 'getListOfCountries',
  },
})
