import { Elysia } from 'elysia'
import { GameSchema, PeriodSchema, StadiumSchema } from '../../components/schemas'
import { TeamscheduleModel } from './model'

export const teamschedule = new Elysia()
  .model({ Game: GameSchema, Period: PeriodSchema, Stadium: StadiumSchema })
  .get('/:format/TeamSchedule/:season/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamscheduleModel.TeamScheduleParams,
    response: { 200: TeamscheduleModel.TeamScheduleResponse200 },
    detail: { tags: [], summary: 'Team Schedule', operationId: 'TeamSchedule' },
  })
