import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbyteamModel } from './model'

export const playergameprojectionstatsbyteam = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameProjectionStatsByTeam/:season/:week/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayergameprojectionstatsbyteamModel.ProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesParams,
    response: {
      200: PlayergameprojectionstatsbyteamModel.ProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByTeamWInjuriesLineupsDfsSalaries',
    },
  })
