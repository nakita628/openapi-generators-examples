import { Elysia, t } from 'elysia'
import { OptimaldirectionsOutputformatModel } from './model'

export const optimaldirectionsOutputformat = new Elysia()
  .get('/optimalDirections.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OptimaldirectionsOutputformatModel.getOptimalDirectionsByOutputFormatParams,
    query: OptimaldirectionsOutputformatModel.getOptimalDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time',
      operationId: 'getOptimalDirections.ByOutputFormat',
    },
  })
  .post('/optimalDirections.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OptimaldirectionsOutputformatModel.postOptimalDirectionsByOutputFormatParams,
    query: OptimaldirectionsOutputformatModel.postOptimalDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and one or more end points which are reordered to minimize total distance or time.',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and one or more end points which are reordered to minimize distance or time.',
      operationId: 'postOptimalDirections.ByOutputFormat',
    },
  })
