import { Elysia } from 'elysia'
import { GameSchema, QuarterSchema, SeriesSchema } from '../../components/schemas'
import { GamesbydateModel } from './model'

export const gamesbydate = new Elysia()
  .model({ Game: GameSchema, Quarter: QuarterSchema, Series: SeriesSchema })
  .get('/:format/GamesByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesbydateModel.GamesByDateParams,
    response: { 200: GamesbydateModel.GamesByDateResponse200 },
    detail: { tags: [], summary: 'Games by Date', operationId: 'GamesByDate' },
  })
