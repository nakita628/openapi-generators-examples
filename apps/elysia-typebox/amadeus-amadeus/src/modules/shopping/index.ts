import { Elysia, t } from 'elysia'
import { ShoppingModel } from './model'

export const shopping = new Elysia()
  .get('/shopping/flight-offers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShoppingModel.getFlightOffersQuery,
    response: { 200: t.Void(), 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['Shopping'],
      summary: 'Return list of Flight Offers based on searching criteria.',
      operationId: 'getFlightOffers',
    },
  })
  .post('/shopping/flight-offers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ShoppingModel.searchFlightOffersHeaders,
    response: { 200: t.Void(), 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['Shopping'],
      summary: 'Return list of Flight Offers based on posted searching criteria.',
      operationId: 'searchFlightOffers',
    },
  })
