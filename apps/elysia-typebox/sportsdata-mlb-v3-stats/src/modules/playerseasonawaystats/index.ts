import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonawaystatsModel } from './model'

export const playerseasonawaystats = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonAwayStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonawaystatsModel.PlayerSeasonAwayStatsParams,
    response: { 200: PlayerseasonawaystatsModel.PlayerSeasonAwayStatsResponse200 },
    detail: { tags: [], summary: 'Player Season Away Stats', operationId: 'PlayerSeasonAwayStats' },
  })
