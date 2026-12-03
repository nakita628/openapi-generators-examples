import { Elysia } from 'elysia'
import { RoundSchema, TournamentSchema } from '../../components/schemas'
import { TournamentsModel } from './model'

export const tournaments = new Elysia()
  .model({ Round: RoundSchema, Tournament: TournamentSchema })
  .get('/:format/Tournaments', ({ params }) => { throw new Error('Not implemented') }, {
    params: TournamentsModel.ScheduleParams,
    response: { 200: TournamentsModel.ScheduleResponse200 },
    detail: { tags: [], summary: 'Schedule', operationId: 'Schedule' },
  })
  .get('/:format/Tournaments/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: TournamentsModel.ScheduleBySeasonParams,
    response: { 200: TournamentsModel.ScheduleBySeasonResponse200 },
    detail: { tags: [], summary: 'Schedule by Season', operationId: 'ScheduleBySeason' },
  })
