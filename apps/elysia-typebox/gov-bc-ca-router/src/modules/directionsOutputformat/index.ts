import { Elysia, t } from 'elysia'
import { DirectionsOutputformatModel } from './model'

export const directionsOutputformat = new Elysia()
  .get('/directions.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DirectionsOutputformatModel.getDirectionsByOutputFormatParams,
    query: DirectionsOutputformatModel.getDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
      operationId: 'getDirections.ByOutputFormat',
    },
  })
  .post('/directions.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DirectionsOutputformatModel.postDirectionsByOutputFormatParams,
    query: DirectionsOutputformatModel.postDirectionsByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['directions'],
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
      operationId: 'postDirections.ByOutputFormat',
    },
  })
