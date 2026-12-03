import { Elysia } from 'elysia'
import { CoachSchema } from '../../components/schemas'
import { CoachesModel } from './model'

export const coaches = new Elysia()
  .model({ Coach: CoachSchema })
  .get('/coaches', ({ query }) => { throw new Error('Not implemented') }, {
    query: CoachesModel.getCoachesQuery,
    response: { 200: CoachesModel.getCoachesResponse200 },
    detail: {
      tags: ['coaches'],
      summary: 'Coaching records and history',
      description: 'Coaching history',
      operationId: 'getCoaches',
    },
  })
