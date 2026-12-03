import { Elysia } from 'elysia'
import { PlayerSeasonThirdDownSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonthirddownstatsModel } from './model'

export const playerseasonthirddownstats = new Elysia()
  .model({ PlayerSeasonThirdDown: PlayerSeasonThirdDownSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonThirdDownStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonthirddownstatsModel.PlayerSeasonThirdDownStatsParams,
    response: { 200: PlayerseasonthirddownstatsModel.PlayerSeasonThirdDownStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Third Down Stats',
      operationId: 'PlayerSeasonThirdDownStats',
    },
  })
