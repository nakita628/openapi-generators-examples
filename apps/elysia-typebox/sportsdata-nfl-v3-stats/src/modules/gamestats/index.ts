import { Elysia } from 'elysia'
import { GameSchema, StadiumSchema } from '../../components/schemas'
import { GamestatsModel } from './model'

export const gamestats = new Elysia()
  .model({ Game: GameSchema, Stadium: StadiumSchema })
  .get('/:format/GameStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamestatsModel.GameStatsBySeasonDeprecatedUseTeamGameStatsInsteadParams,
    response: { 200: GamestatsModel.GameStatsBySeasonDeprecatedUseTeamGameStatsInsteadResponse200 },
    detail: {
      tags: [],
      summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
      description: 'Game stats for a specified season.',
      operationId: 'GameStatsBySeasonDeprecatedUseTeamGameStatsInstead',
    },
  })
