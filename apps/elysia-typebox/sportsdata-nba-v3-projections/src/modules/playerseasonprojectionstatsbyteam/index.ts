import { Elysia } from 'elysia'
import { PlayerSeasonProjectionSchema } from '../../components/schemas'
import { PlayerseasonprojectionstatsbyteamModel } from './model'

export const playerseasonprojectionstatsbyteam = new Elysia()
  .model({ PlayerSeasonProjection: PlayerSeasonProjectionSchema })
  .get('/:format/PlayerSeasonProjectionStatsByTeam/:season/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonprojectionstatsbyteamModel.ProjectedPlayerSeasonStatsByTeamParams,
    response: {
      200: PlayerseasonprojectionstatsbyteamModel.ProjectedPlayerSeasonStatsByTeamResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Season Stats by Team',
      operationId: 'ProjectedPlayerSeasonStatsByTeam',
    },
  })
