import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergamestatsbyweekdeltaModel } from './model'

export const playergamestatsbyweekdelta = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameStatsByWeekDelta/:season/:week/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbyweekdeltaModel.PlayerGameStatsByWeekDeltaParams,
    response: { 200: PlayergamestatsbyweekdeltaModel.PlayerGameStatsByWeekDeltaResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Stats by Week Delta',
      operationId: 'PlayerGameStatsByWeekDelta',
    },
  })
