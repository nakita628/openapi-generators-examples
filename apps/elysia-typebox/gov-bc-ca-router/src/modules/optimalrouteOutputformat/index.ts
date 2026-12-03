import { Elysia, t } from 'elysia'
import { OptimalrouteOutputformatModel } from './model'

export const optimalrouteOutputformat = new Elysia()
  .get('/optimalRoute.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OptimalrouteOutputformatModel.getOptimalRouteByOutputFormatParams,
    query: OptimalrouteOutputformatModel.getOptimalRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time',
      operationId: 'getOptimalRoute.ByOutputFormat',
    },
  })
  .post('/optimalRoute.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OptimalrouteOutputformatModel.postOptimalRouteByOutputFormatParams,
    query: OptimalrouteOutputformatModel.postOptimalRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      operationId: 'postOptimalRoute.ByOutputFormat',
    },
  })
