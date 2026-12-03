import { Elysia, t } from 'elysia'
import { GameLinesSchema } from '../../components/schemas'
import { LinesModel } from './model'

export const lines = new Elysia()
  .model({ GameLines: GameLinesSchema })
  .get('/lines', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinesModel.getLinesQuery,
    response: { 200: LinesModel.getLinesResponse200, 400: t.Void() },
    detail: {
      tags: ['betting'],
      summary: 'Betting lines',
      description: 'Closing betting lines',
      operationId: 'getLines',
    },
  })
