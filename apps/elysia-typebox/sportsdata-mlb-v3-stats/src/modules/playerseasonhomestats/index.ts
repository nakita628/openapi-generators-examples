import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonhomestatsModel } from './model'

export const playerseasonhomestats = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonHomeStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonhomestatsModel.PlayerSeasonHomeStatsParams,
    response: { 200: PlayerseasonhomestatsModel.PlayerSeasonHomeStatsResponse200 },
    detail: { tags: [], summary: 'Player Season Home Stats', operationId: 'PlayerSeasonHomeStats' },
  })
