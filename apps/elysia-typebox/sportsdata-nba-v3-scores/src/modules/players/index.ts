import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { PlayersModel } from './model'

export const players = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/Players', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayerDetailsByActiveParams,
    response: { 200: PlayersModel.PlayerDetailsByActiveResponse200 },
    detail: { tags: [], summary: 'Player Details by Active', operationId: 'PlayerDetailsByActive' },
  })
  .get('/:format/Players/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayersByTeamParams,
    response: { 200: PlayersModel.PlayersByTeamResponse200 },
    detail: {
      tags: [],
      summary: 'Players by Team',
      description: 'This endpoint provides active player details by team.',
      operationId: 'PlayersByTeam',
    },
  })
