import { Elysia } from 'elysia'
import { GameSchema, PeriodSchema, StadiumSchema } from '../../components/schemas'
import { GamesbyweekModel } from './model'

export const gamesbyweek = new Elysia()
  .model({ Game: GameSchema, Period: PeriodSchema, Stadium: StadiumSchema })
  .get('/:format/GamesByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesbyweekModel.GamesByWeekParams,
    response: { 200: GamesbyweekModel.GamesByWeekResponse200 },
    detail: { tags: [], summary: 'Games by Week', operationId: 'GamesByWeek' },
  })
