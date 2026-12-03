import { Elysia, t } from 'elysia'
import { DistanceModel } from './model'

export const distance = new Elysia()
  .get('/distance/betweenPairs.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistanceModel.getDistanceBetweenPairsByOutputFormatParams,
    query: DistanceModel.getDistanceBetweenPairsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary: 'Get distance and travel time between each pair of geographic points',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      operationId: 'getDistanceBetweenPairs.ByOutputFormat',
    },
  })
  .post('/distance/betweenPairs.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistanceModel.postDistanceBetweenPairsByOutputFormatParams,
    query: DistanceModel.postDistanceBetweenPairsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary: 'Get distance and travel time between each pair of geographic points',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      operationId: 'postDistanceBetweenPairs.ByOutputFormat',
    },
  })
