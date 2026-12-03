import { Elysia } from 'elysia'
import { PlayerOwnershipSchema } from '../../components/schemas'
import { PlayerownershipModel } from './model'

export const playerownership = new Elysia()
  .model({ PlayerOwnership: PlayerOwnershipSchema })
  .get('/:format/PlayerOwnership/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerownershipModel.FantasyPlayerOwnershipPercentagesSeasonLongParams,
    response: { 200: PlayerownershipModel.FantasyPlayerOwnershipPercentagesSeasonLongResponse200 },
    detail: {
      tags: [],
      summary: 'Fantasy Player Ownership Percentages (Season-Long)',
      operationId: 'FantasyPlayerOwnershipPercentagesSeasonLong',
    },
  })
