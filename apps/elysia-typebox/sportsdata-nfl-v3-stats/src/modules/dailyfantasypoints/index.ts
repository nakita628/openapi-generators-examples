import { Elysia } from 'elysia'
import { DailyFantasyScoringSchema } from '../../components/schemas'
import { DailyfantasypointsModel } from './model'

export const dailyfantasypoints = new Elysia()
  .model({ DailyFantasyScoring: DailyFantasyScoringSchema })
  .get('/:format/DailyFantasyPoints/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: DailyfantasypointsModel.DailyFantasyScoringParams,
    response: { 200: DailyfantasypointsModel.DailyFantasyScoringResponse200 },
    detail: { tags: [], summary: 'Daily Fantasy Scoring', operationId: 'DailyFantasyScoring' },
  })
