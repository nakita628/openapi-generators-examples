import { Elysia } from 'elysia'
import { GameSchema, PlayoffAggregateScoreSchema } from '../../components/schemas'
import { UpcomingschedulebyplayerModel } from './model'

export const upcomingschedulebyplayer = new Elysia()
  .model({ Game: GameSchema, PlayoffAggregateScore: PlayoffAggregateScoreSchema })
  .get('/:format/UpcomingScheduleByPlayer/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: UpcomingschedulebyplayerModel.UpcomingScheduleByPlayerParams,
    response: { 200: UpcomingschedulebyplayerModel.UpcomingScheduleByPlayerResponse200 },
    detail: {
      tags: [],
      summary: 'Upcoming Schedule By Player',
      operationId: 'UpcomingScheduleByPlayer',
    },
  })
