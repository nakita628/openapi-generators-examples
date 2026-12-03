import { Elysia } from 'elysia'
import { PlayerSeasonRedZoneSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonredzoneinsidetenstatsModel } from './model'

export const playerseasonredzoneinsidetenstats = new Elysia()
  .model({ PlayerSeasonRedZone: PlayerSeasonRedZoneSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonRedZoneInsideTenStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonredzoneinsidetenstatsModel.PlayerSeasonRedZoneStatsInsideTenParams,
    response: {
      200: PlayerseasonredzoneinsidetenstatsModel.PlayerSeasonRedZoneStatsInsideTenResponse200,
    },
    detail: {
      tags: [],
      summary: 'Player Season Red Zone Stats Inside Ten',
      operationId: 'PlayerSeasonRedZoneStatsInsideTen',
    },
  })
