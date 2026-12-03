import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { PlayerModel } from './model'

export const player = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/Player/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerModel.PlayerDetailsByPlayerParams,
    response: { 200: 'Player' },
    detail: { tags: [], summary: 'Player Details by Player', operationId: 'PlayerDetailsByPlayer' },
  })
