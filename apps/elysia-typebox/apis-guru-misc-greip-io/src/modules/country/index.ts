import { Elysia, t } from 'elysia'
import { CountryModel } from './model'

export const country = new Elysia().get('/Country', ({ query }) => { throw new Error('Not implemented') }, {
  query: CountryModel.getCountryQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description:
      'Country endpoint: Returns the information of a specific country by passing the `countrCode`.',
    operationId: 'getCountry',
  },
})
