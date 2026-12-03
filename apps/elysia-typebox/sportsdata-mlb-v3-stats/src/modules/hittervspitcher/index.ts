import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { HittervspitcherModel } from './model'

export const hittervspitcher = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/HitterVsPitcher/:hitterid/:pitcherid', ({ params }) => { throw new Error('Not implemented') }, {
    params: HittervspitcherModel.BatterVsPitcherStatsParams,
    response: { 200: HittervspitcherModel.BatterVsPitcherStatsResponse200 },
    detail: { tags: [], summary: 'Batter vs. Pitcher Stats', operationId: 'BatterVsPitcherStats' },
  })
