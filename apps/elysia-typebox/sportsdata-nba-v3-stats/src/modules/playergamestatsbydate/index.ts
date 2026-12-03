import { Elysia } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'
import { PlayergamestatsbydateModel } from './model'

export const playergamestatsbydate = new Elysia()
  .model({ PlayerGame: PlayerGameSchema })
  .get('/:format/PlayerGameStatsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayergamestatsbydateModel.PlayerGameStatsByDateParams,
    response: { 200: PlayergamestatsbydateModel.PlayerGameStatsByDateResponse200 },
    detail: {
      tags: [],
      summary: 'Player Game Stats by Date',
      operationId: 'PlayerGameStatsByDate',
    },
  })
