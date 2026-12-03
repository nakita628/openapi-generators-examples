import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { PlayersModel } from './model'

export const players = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/Players', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayerDetailsByActiveParams,
    response: { 200: PlayersModel.PlayerDetailsByActiveResponse200 },
    detail: { tags: [], summary: 'Player Details By Active', operationId: 'PlayerDetailsByActive' },
  })
  .get('/:format/Players/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayerDetailsByTeamParams,
    response: { 200: PlayersModel.PlayerDetailsByTeamResponse200 },
    detail: { tags: [], summary: 'Player Details by Team', operationId: 'PlayerDetailsByTeam' },
  })
