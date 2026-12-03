import { Elysia } from 'elysia'
import { PlaySchema } from '../../components/schemas'
import { PlaysModel } from './model'

export const plays = new Elysia()
  .model({ Play: PlaySchema })
  .get('/plays', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlaysModel.getPlaysQuery,
    response: { 200: PlaysModel.getPlaysResponse200 },
    detail: {
      tags: ['plays'],
      summary: 'Play by play data',
      description: 'Get play data and results',
      operationId: 'getPlays',
    },
  })
