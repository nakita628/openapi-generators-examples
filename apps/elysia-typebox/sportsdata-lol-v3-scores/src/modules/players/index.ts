import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { PlayersModel } from './model'

export const players = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/Players', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PlayersParams,
    response: { 200: PlayersModel.PlayersResponse200 },
    detail: { tags: [], summary: 'Players', description: 'Players', operationId: 'Players' },
  })
