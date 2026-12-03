import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsbyteamModel } from './model'

export const playerseasonprojectionstatsbyteam = new Elysia()
  .model({
    PlayerSeasonProjection: PlayerSeasonProjectionSchema,
    ScoringDetail: ScoringDetailSchema,
  })
  .get('/:format/PlayerSeasonProjectionStatsByTeam/:season/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsbyteamModel.ProjectedPlayerSeasonStatsByTeamWAdpParams,
    response: {
      200: PlayerseasonprojectionstatsbyteamModel.ProjectedPlayerSeasonStatsByTeamWAdpResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats by Team (w/ ADP)',
      operationId: 'ProjectedPlayerSeasonStatsByTeamWAdp',
    },
  })
