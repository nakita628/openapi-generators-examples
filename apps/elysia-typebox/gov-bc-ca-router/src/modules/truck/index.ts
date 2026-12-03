import { Elysia, t } from 'elysia'
import { TruckModel } from './model'

export const truck = new Elysia()
  .get('/truck/directions.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.getTruckDirectionsByOutputFormatParams,
    query: TruckModel.getTruckDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points for a commercial vehicle',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points for a commercial vehicle',
      operationId: 'getTruckDirections.ByOutputFormat',
    },
  })
  .post('/truck/directions.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.postTruckDirectionsByOutputFormatParams,
    query: TruckModel.postTruckDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
      operationId: 'postTruckDirections.ByOutputFormat',
    },
  })
  .get('/truck/distance.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.getTruckDistanceByOutputFormatParams,
    query: TruckModel.getTruckDistanceByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary:
        'Get distance and travel time between two geographic points for a commercial vehicle',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      operationId: 'getTruckDistance.ByOutputFormat',
    },
  })
  .post('/truck/distance.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.postTruckDistanceByOutputFormatParams,
    query: TruckModel.postTruckDistanceByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary: 'Get distance and travel time between two geographic points',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      operationId: 'postTruckDistance.ByOutputFormat',
    },
  })
  .get('/truck/distance/betweenPairs.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.getTruckDistanceBetweenPairsByOutputFormatParams,
    query: TruckModel.getTruckDistanceBetweenPairsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary:
        'Get distance and travel time between each pair of geographic points for a commercial vehicle',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints for a commercial vehicle. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      operationId: 'getTruckDistanceBetweenPairs.ByOutputFormat',
    },
  })
  .post('/truck/distance/betweenPairs.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.postTruckDistanceBetweenPairsByOutputFormatParams,
    query: TruckModel.postTruckDistanceBetweenPairsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['distance'],
      summary: 'Get distance and travel time between each pair of geographic points',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      operationId: 'postTruckDistanceBetweenPairs.ByOutputFormat',
    },
  })
  .get('/truck/optimalDirections.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.getTruckOptimalDirectionsByOutputFormatParams,
    query: TruckModel.getTruckOptimalDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time for a commercial vehicle.',
      operationId: 'getTruckOptimalDirections.ByOutputFormat',
    },
  })
  .post('/truck/optimalDirections.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.postTruckOptimalDirectionsByOutputFormatParams,
    query: TruckModel.postTruckOptimalDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and one or more end points which are reordered to minimize total distance or time.',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and one or more end points which are reordered to minimize distance or time.',
      operationId: 'postTruckOptimalDirections.ByOutputFormat',
    },
  })
  .get('/truck/optimalRoute.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.getTruckOptimalRouteByOutputFormatParams,
    query: TruckModel.getTruckOptimalRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time for a commercial vehicle.',
      operationId: 'getTruckOptimalRoute.ByOutputFormat',
    },
  })
  .post('/truck/optimalRoute.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.postTruckOptimalRouteByOutputFormatParams,
    query: TruckModel.postTruckOptimalRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      operationId: 'postTruckOptimalRoute.ByOutputFormat',
    },
  })
  .get('/truck/route.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.getTruckRouteByOutputFormatParams,
    query: TruckModel.getTruckRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary:
        'Get the path, distance and travel time between a series of geographic points for a commercial vehicle',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points for a commercial vehicle.',
      operationId: 'getTruckRoute.ByOutputFormat',
    },
  })
  .post('/truck/route.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TruckModel.postTruckRouteByOutputFormatParams,
    query: TruckModel.postTruckRouteByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route'],
      summary: 'Get the path, distance and travel time between a series of geographic points',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      operationId: 'postTruckRoute.ByOutputFormat',
    },
  })
