import { Elysia } from 'elysia'
import { PlayerSeasonSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonstatsbyteamModel } from './model'

export const playerseasonstatsbyteam = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonStatsByTeam/:season/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsbyteamModel.PlayerSeasonStatsByTeamParams,
    response: { 200: PlayerseasonstatsbyteamModel.PlayerSeasonStatsByTeamResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Stats by Team',
      operationId: 'PlayerSeasonStatsByTeam',
    },
  })
