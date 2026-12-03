import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { PlayersbyteamModel } from './model'

export const playersbyteam = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/PlayersByTeam/:teamid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersbyteamModel.PlayersByTeamParams,
    response: { 200: PlayersbyteamModel.PlayersByTeamResponse200 },
    detail: {
      tags: [],
      summary: 'Players by Team',
      description: 'Players by Team',
      operationId: 'PlayersByTeam',
    },
  })
