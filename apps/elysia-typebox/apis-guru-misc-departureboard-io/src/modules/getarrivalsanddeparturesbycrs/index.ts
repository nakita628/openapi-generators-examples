import { Elysia, t } from 'elysia'
import { GetarrivalsanddeparturesbycrsModel } from './model'

export const getarrivalsanddeparturesbycrs = new Elysia().get(
  '/getArrivalsAndDeparturesByCRS/:CRS',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: GetarrivalsanddeparturesbycrsModel.getArrivalsAndDeparturesByCRSParams,
    query: GetarrivalsanddeparturesbycrsModel.getArrivalsAndDeparturesByCRSQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Departures & Arrivals'],
      summary:
        'getArrivalsAndDeparturesByCRS is used to get a list of services arriving to and departing from a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
      operationId: 'getArrivalsAndDeparturesByCRS',
    },
  },
)
