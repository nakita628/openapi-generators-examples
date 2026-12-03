import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergamestatsbyteamModel } from './model'

export const playergamestatsbyteam = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameStatsByTeam/:season/:week/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbyteamModel.PlayerGameStatsByTeamParams,
    response: { 200: PlayergamestatsbyteamModel.PlayerGameStatsByTeamResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Stats by Team',
      operationId: 'PlayerGameStatsByTeam',
    },
  })
