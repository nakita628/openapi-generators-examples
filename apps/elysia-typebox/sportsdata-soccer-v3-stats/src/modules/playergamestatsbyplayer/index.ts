import { Elysia } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'
import { PlayergamestatsbyplayerModel } from './model'

export const playergamestatsbyplayer = new Elysia()
  .model({ PlayerGame: PlayerGameSchema })
  .get('/:format/PlayerGameStatsByPlayer/:date/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbyplayerModel.PlayerGameStatsByPlayerParams,
    response: { 200: PlayergamestatsbyplayerModel.PlayerGameStatsByPlayerResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Stats by Player',
      operationId: 'PlayerGameStatsByPlayer',
    },
  })
