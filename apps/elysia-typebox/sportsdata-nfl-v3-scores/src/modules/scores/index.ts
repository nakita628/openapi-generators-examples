import { Elysia } from 'elysia'
import { ScoreSchema, StadiumSchema } from '../../components/schemas'
import { ScoresModel } from './model'

export const scores = new Elysia()
  .model({ Score: ScoreSchema, Stadium: StadiumSchema })
  .get('/:format/Scores/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.ScoresBySeasonParams,
    response: { 200: ScoresModel.ScoresBySeasonResponse200 },
    detail: {
      tags: [],
      summary: 'Scores by Season ',
      description: 'Game scores for a specified season.',
      operationId: 'ScoresBySeason',
    },
  })
