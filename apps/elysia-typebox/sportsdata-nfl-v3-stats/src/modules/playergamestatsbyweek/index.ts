import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergamestatsbyweekModel } from './model'

export const playergamestatsbyweek = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameStatsByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbyweekModel.PlayerGameStatsByWeekParams,
    response: { 200: PlayergamestatsbyweekModel.PlayerGameStatsByWeekResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Stats by Week',
      operationId: 'PlayerGameStatsByWeek',
    },
  })
