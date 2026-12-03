import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { TeamhittersvspitcherModel } from './model'

export const teamhittersvspitcher = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/TeamHittersVsPitcher/:gameid/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamhittersvspitcherModel.TeamHittingVsStartingPitcherParams,
    response: { 200: TeamhittersvspitcherModel.TeamHittingVsStartingPitcherResponse200 },
    detail: {
      tags: [],
      summary: 'Team Hitting vs. Starting Pitcher',
      operationId: 'TeamHittingVsStartingPitcher',
    },
  })
