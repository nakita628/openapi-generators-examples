import { Elysia, t } from 'elysia'
import { CountriesModel } from './model'

export const countries = new Elysia().get('/countries/:type', ({ params, headers }) => { throw new Error('Not implemented') }, {
  params: CountriesModel.GetCountriesParams,
  headers: CountriesModel.GetCountriesHeaders,
  response: { 200: t.Void() },
  detail: {
    tags: ['Countries'],
    summary: 'Get countries',
    description: 'Get a list of all countries, including names and codes.',
    operationId: 'Get countries',
  },
})
