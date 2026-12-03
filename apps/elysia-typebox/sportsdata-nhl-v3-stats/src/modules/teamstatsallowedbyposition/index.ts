import { Elysia } from 'elysia'
import { OpponentSeasonSchema, TeamSeasonSchema } from '../../components/schemas'
import { TeamstatsallowedbypositionModel } from './model'

export const teamstatsallowedbyposition = new Elysia()
  .model({ OpponentSeason: OpponentSeasonSchema, TeamSeason: TeamSeasonSchema })
  .get('/:format/TeamStatsAllowedByPosition/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamstatsallowedbypositionModel.TeamStatsAllowedByPositionParams,
    response: { 200: TeamstatsallowedbypositionModel.TeamStatsAllowedByPositionResponse200 },
    detail: {
      tags: [],
      summary: 'Team Stats Allowed by Position',
      operationId: 'TeamStatsAllowedByPosition',
    },
  })
