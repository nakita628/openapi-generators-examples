import { Elysia } from 'elysia'
import { PlayerSeasonRedZoneSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonredzonestatsModel } from './model'

export const playerseasonredzonestats = new Elysia()
  .model({ PlayerSeasonRedZone: PlayerSeasonRedZoneSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonRedZoneStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonredzonestatsModel.PlayerSeasonRedZoneStatsParams,
    response: { 200: PlayerseasonredzonestatsModel.PlayerSeasonRedZoneStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Red Zone Stats',
      operationId: 'PlayerSeasonRedZoneStats',
    },
  })
