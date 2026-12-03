import { Elysia, t } from 'elysia'
import { DistanceOutputformatModel } from './model'

export const distanceOutputformat = new Elysia()
  .get('/distance.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistanceOutputformatModel.getDistanceByOutputFormatParams,
    query: DistanceOutputformatModel.getDistanceByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary: 'Get distance and travel time between two geographic points',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      operationId: 'getDistance.ByOutputFormat',
    },
  })
  .post('/distance.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistanceOutputformatModel.postDistanceByOutputFormatParams,
    query: DistanceOutputformatModel.postDistanceByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary: 'Get distance and travel time between two geographic points',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      operationId: 'postDistance.ByOutputFormat',
    },
  })
