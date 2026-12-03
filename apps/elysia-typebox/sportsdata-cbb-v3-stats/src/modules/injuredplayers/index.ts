import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { InjuredplayersModel } from './model'

export const injuredplayers = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/InjuredPlayers', ({ params }) => { throw new Error('Not implemented') }, {
    params: InjuredplayersModel.InjuredPlayersParams,
    response: { 200: InjuredplayersModel.InjuredPlayersResponse200 },
    detail: {
      tags: [],
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured college basketball players, along with injury details.',
      operationId: 'InjuredPlayers',
    },
  })
