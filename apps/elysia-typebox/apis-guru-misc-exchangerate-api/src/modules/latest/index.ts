import { Elysia } from 'elysia'
import { LatestModel } from './model'

export const latest = new Elysia().get('/latest/:base_currency', ({ params }) => { throw new Error('Not implemented') }, {
  params: LatestModel.getLatestByBase_currencyParams,
  response: {
    200: LatestModel.getLatestByBase_currencyResponse200,
    404: LatestModel.getLatestByBase_currencyResponse404,
  },
  detail: {
    tags: [],
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
    operationId: 'getLatestByBase_currency',
  },
})
