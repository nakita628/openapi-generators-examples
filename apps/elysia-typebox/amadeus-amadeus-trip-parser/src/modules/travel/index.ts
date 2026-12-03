import { Elysia, t } from 'elysia'
import { TravelModel } from './model'

export const travel = new Elysia().post('/travel/trip-parser', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void(), 501: t.Void() },
  detail: {
    tags: ['Trip'],
    summary: 'POST Trip Parser request',
    operationId: 'PostTripParserRequest',
  },
})
