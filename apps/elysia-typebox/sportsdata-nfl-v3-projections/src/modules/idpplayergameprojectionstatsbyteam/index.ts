import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { IdpplayergameprojectionstatsbyteamModel } from './model'

export const idpplayergameprojectionstatsbyteam = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/IdpPlayerGameProjectionStatsByTeam/:season/:week/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      IdpplayergameprojectionstatsbyteamModel.IdpProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesParams,
    response: {
      200: IdpplayergameprojectionstatsbyteamModel.IdpProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'IDP Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
      operationId: 'IdpProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalaries',
    },
  })
