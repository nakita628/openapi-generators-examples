import { Elysia, t } from 'elysia'
import { GetnextdeparturesbycrsModel } from './model'

export const getnextdeparturesbycrs = new Elysia().get(
  '/getNextDeparturesByCRS/:CRS',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: GetnextdeparturesbycrsModel.getNextDeparturesByCRSParams,
    query: GetnextdeparturesbycrsModel.getNextDeparturesByCRSQuery,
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
        'getNextDeparturesByCRS is used to get the next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place. This will return the next departures for each of the filterList stations specified. It may not return the fastest next service. To get the fastest next service use the getFastestDeparturesByCRS endpoint.',
      operationId: 'getNextDeparturesByCRS',
    },
  },
)
