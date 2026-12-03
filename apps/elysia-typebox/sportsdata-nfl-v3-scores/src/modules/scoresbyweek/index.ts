import { Elysia } from 'elysia'
import { ScoreSchema, StadiumSchema } from '../../components/schemas'
import { ScoresbyweekModel } from './model'

export const scoresbyweek = new Elysia()
  .model({ Score: ScoreSchema, Stadium: StadiumSchema })
  .get('/:format/ScoresByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresbyweekModel.ScoresByWeekParams,
    response: { 200: ScoresbyweekModel.ScoresByWeekResponse200 },
    detail: {
      tags: [],
      summary: 'Scores by Week',
      description: 'Get game scores for a specified week of a season.',
      operationId: 'ScoresByWeek',
    },
  })
