import { Elysia, t } from 'elysia'
import { RidesModel } from './model'

export const rides = new Elysia()
  .get('/rides/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RidesModel.GetARideParams,
    headers: RidesModel.GetARideHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Rides'], summary: 'Get a ride', operationId: 'Get a ride' },
  })
  .get('/rides/:id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RidesModel.CancelARideParams,
    headers: RidesModel.CancelARideHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Rides'],
      summary: 'Cancel a Ride',
      description: '**Must be authenticate**',
      operationId: 'Cancel a Ride',
    },
  })
  .get('/rides/:id/cancel_fees', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RidesModel.CancelFeeOfARideParams,
    headers: RidesModel.CancelFeeOfARideHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Rides'],
      summary: 'Cancel fee of a Ride',
      description: '**Must be authenticate**',
      operationId: 'Cancel fee of a Ride',
    },
  })
  .get('/rides/:id/estimate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RidesModel.EstimateARideParams,
    headers: RidesModel.EstimateARideHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Rides'], summary: 'Estimate a ride', operationId: 'Estimate a ride' },
  })
  .post('/rides/:id/reserve', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RidesModel.ReserveARideParams,
    headers: RidesModel.ReserveARideHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Rides'],
      summary: 'Reserve a ride',
      description:
        'To book, the ride must belong to the connected user. The ride must have a main passenger at least, the booking user id and the payment hash must be set.\n\n**Must be authenticate**',
      operationId: 'Reserve a ride',
    },
  })
