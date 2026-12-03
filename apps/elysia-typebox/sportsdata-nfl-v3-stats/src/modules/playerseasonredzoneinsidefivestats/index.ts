import { Elysia } from 'elysia'
import { PlayerSeasonRedZoneSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonredzoneinsidefivestatsModel } from './model'

export const playerseasonredzoneinsidefivestats = new Elysia()
  .model({ PlayerSeasonRedZone: PlayerSeasonRedZoneSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonRedZoneInsideFiveStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonredzoneinsidefivestatsModel.PlayerSeasonRedZoneStatsInsideFiveParams,
    response: {
      200: PlayerseasonredzoneinsidefivestatsModel.PlayerSeasonRedZoneStatsInsideFiveResponse200,
    },
    detail: {
      tags: [],
      summary: 'Player Season Red Zone Stats Inside Five',
      operationId: 'PlayerSeasonRedZoneStatsInsideFive',
    },
  })
