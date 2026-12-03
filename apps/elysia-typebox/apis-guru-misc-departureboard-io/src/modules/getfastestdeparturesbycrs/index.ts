import { Elysia, t } from 'elysia'
import { GetfastestdeparturesbycrsModel } from './model'

export const getfastestdeparturesbycrs = new Elysia().get(
  '/getFastestDeparturesByCRS/:CRS',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: GetfastestdeparturesbycrsModel.getFastestDeparturesByCRSParams,
    query: GetfastestdeparturesbycrsModel.getFastestDeparturesByCRSQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Fastest and Next Departures'],
      summary:
        'getFastestDeparturesByCRS is used to get the fastest next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place.',
      operationId: 'getFastestDeparturesByCRS',
    },
  },
)
