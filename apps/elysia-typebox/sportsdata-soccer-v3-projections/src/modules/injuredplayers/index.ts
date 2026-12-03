import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { InjuredplayersModel } from './model'

export const injuredplayers = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/InjuredPlayers/:competition', ({ params }) => { throw new Error('Not implemented') }, {
    params: InjuredplayersModel.InjuredPlayersByCompetitionParams,
    response: { 200: InjuredplayersModel.InjuredPlayersByCompetitionResponse200 },
    detail: {
      tags: [],
      summary: 'Injured Players By Competition',
      description:
        'This endpoint provides all currently injured soccer players by competition, along with injury details.',
      operationId: 'InjuredPlayersByCompetition',
    },
  })
