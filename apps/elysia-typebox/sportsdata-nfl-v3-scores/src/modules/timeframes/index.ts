import { Elysia } from 'elysia'
import { TimeframeSchema } from '../../components/schemas'
import { TimeframesModel } from './model'

export const timeframes = new Elysia()
  .model({ Timeframe: TimeframeSchema })
  .get('/:format/Timeframes/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: TimeframesModel.TimeframesParams,
    response: { 200: TimeframesModel.TimeframesResponse200 },
    detail: {
      tags: [],
      summary: 'Timeframes',
      description: 'Get detailed information about past, present, and future timeframes.',
      operationId: 'Timeframes',
    },
  })
