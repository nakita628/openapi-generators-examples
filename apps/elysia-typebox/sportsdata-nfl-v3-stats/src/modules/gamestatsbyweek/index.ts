import { Elysia } from 'elysia'
import { GameSchema, StadiumSchema } from '../../components/schemas'
import { GamestatsbyweekModel } from './model'

export const gamestatsbyweek = new Elysia()
  .model({ Game: GameSchema, Stadium: StadiumSchema })
  .get('/:format/GameStatsByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamestatsbyweekModel.GameStatsByWeekDeprecatedUseTeamGameStatsInsteadParams,
    response: {
      200: GamestatsbyweekModel.GameStatsByWeekDeprecatedUseTeamGameStatsInsteadResponse200,
    },
    detail: {
      tags: [],
      summary: 'Game Stats by Week (Deprecated, use Team Game Stats instead)',
      description: 'Game stats for a specified season and week.',
      operationId: 'GameStatsByWeekDeprecatedUseTeamGameStatsInstead',
    },
  })
