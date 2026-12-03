import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergamestatsbyplayeridModel } from './model'

export const playergamestatsbyplayerid = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameStatsByPlayerID/:season/:week/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbyplayeridModel.PlayerGameStatsByPlayerParams,
    response: { 200: 'PlayerGame' },
    detail: {
      tags: [],
      summary: 'Player Game Stats by Player',
      operationId: 'PlayerGameStatsByPlayer',
    },
  })
