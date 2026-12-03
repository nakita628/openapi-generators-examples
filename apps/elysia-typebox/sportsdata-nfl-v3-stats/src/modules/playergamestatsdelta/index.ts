import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergamestatsdeltaModel } from './model'

export const playergamestatsdelta = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameStatsDelta/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsdeltaModel.PlayerGameStatsDeltaParams,
    response: { 200: PlayergamestatsdeltaModel.PlayerGameStatsDeltaResponse200 },
    detail: { tags: [], summary: 'Player Game Stats Delta', operationId: 'PlayerGameStatsDelta' },
  })
