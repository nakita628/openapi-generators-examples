import { Elysia } from 'elysia'
import { ScoreSchema, StadiumSchema } from '../../components/schemas'
import { ScoresbydateModel } from './model'

export const scoresbydate = new Elysia()
  .model({ Score: ScoreSchema, Stadium: StadiumSchema })
  .get('/:format/ScoresByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresbydateModel.ScoresByDateParams,
    response: { 200: ScoresbydateModel.ScoresByDateResponse200 },
    detail: {
      tags: [],
      summary: 'Scores by Date',
      description: 'Get game scores for a specified week of a season.',
      operationId: 'ScoresByDate',
    },
  })
