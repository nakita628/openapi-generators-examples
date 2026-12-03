import { Elysia, t } from 'elysia'
import { CityModel } from './model'

export const city = new Elysia().get('/city', ({ query }) => { throw new Error('Not implemented') }, {
  query: CityModel.getCityQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description: 'Get City name by using latitude and longitude',
    operationId: 'getCity',
  },
})
