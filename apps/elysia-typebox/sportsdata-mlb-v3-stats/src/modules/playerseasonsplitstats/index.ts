import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonsplitstatsModel } from './model'

export const playerseasonsplitstats = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonSplitStats/:season/:split', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonsplitstatsModel.PlayerSeasonSplitStatsParams,
    response: { 200: PlayerseasonsplitstatsModel.PlayerSeasonSplitStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Split Stats',
      operationId: 'PlayerSeasonSplitStats',
    },
  })
