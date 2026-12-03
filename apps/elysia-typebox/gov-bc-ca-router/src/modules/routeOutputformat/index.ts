import { Elysia, t } from 'elysia'
import { RouteOutputformatModel } from './model'

export const routeOutputformat = new Elysia()
  .get('/route.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RouteOutputformatModel.getRouteByOutputFormatParams,
    query: RouteOutputformatModel.getRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary: 'Get the path, distance and travel time between a series of geographic points',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      operationId: 'getRoute.ByOutputFormat',
    },
  })
  .post('/route.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RouteOutputformatModel.postRouteByOutputFormatParams,
    query: RouteOutputformatModel.postRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary: 'Get the path, distance and travel time between a series of geographic points',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      operationId: 'postRoute.ByOutputFormat',
    },
  })
