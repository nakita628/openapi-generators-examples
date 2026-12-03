import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergamestatsbyseasonModel } from './model'

export const playergamestatsbyseason = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameStatsBySeason/:season/:playerid/:numberofgames', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbyseasonModel.PlayerGameLogsBySeasonParams,
    response: { 200: PlayergamestatsbyseasonModel.PlayerGameLogsBySeasonResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Logs By Season',
      operationId: 'PlayerGameLogsBySeason',
    },
  })
