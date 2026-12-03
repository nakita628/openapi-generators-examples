import { Elysia } from 'elysia'
import { PlayerGameRedZoneSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergameredzoneinsidetenstatsModel } from './model'

export const playergameredzoneinsidetenstats = new Elysia()
  .model({ PlayerGameRedZone: PlayerGameRedZoneSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameRedZoneInsideTenStats/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergameredzoneinsidetenstatsModel.PlayerGameRedZoneStatsInsideTenParams,
    response: {
      200: PlayergameredzoneinsidetenstatsModel.PlayerGameRedZoneStatsInsideTenResponse200,
    },
    detail: {
      tags: [],
      summary: 'Player Game Red Zone Stats Inside Ten',
      operationId: 'PlayerGameRedZoneStatsInsideTen',
    },
  })
