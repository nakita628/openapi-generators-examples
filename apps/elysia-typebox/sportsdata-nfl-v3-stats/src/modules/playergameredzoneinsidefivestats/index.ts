import { Elysia } from 'elysia'
import { PlayerGameRedZoneSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergameredzoneinsidefivestatsModel } from './model'

export const playergameredzoneinsidefivestats = new Elysia()
  .model({ PlayerGameRedZone: PlayerGameRedZoneSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameRedZoneInsideFiveStats/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergameredzoneinsidefivestatsModel.PlayerGameRedZoneStatsInsideFiveParams,
    response: {
      200: PlayergameredzoneinsidefivestatsModel.PlayerGameRedZoneStatsInsideFiveResponse200,
    },
    detail: {
      tags: [],
      summary: 'Player Game Red Zone Stats Inside Five',
      operationId: 'PlayerGameRedZoneStatsInsideFive',
    },
  })
