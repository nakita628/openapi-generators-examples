import { Elysia } from 'elysia'
import { PlayerGameRedZoneSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergameredzonestatsModel } from './model'

export const playergameredzonestats = new Elysia()
  .model({ PlayerGameRedZone: PlayerGameRedZoneSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameRedZoneStats/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergameredzonestatsModel.PlayerGameRedZoneStatsParams,
    response: { 200: PlayergameredzonestatsModel.PlayerGameRedZoneStatsResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Red Zone Stats',
      operationId: 'PlayerGameRedZoneStats',
    },
  })
