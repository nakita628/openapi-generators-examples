import { Elysia } from 'elysia'
import { LastcompletedseasonModel } from './model'

export const lastcompletedseason = new Elysia().get(
  '/:format/LastCompletedSeason',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: LastcompletedseasonModel.SeasonLastCompletedParams,
    response: { 200: LastcompletedseasonModel.SeasonLastCompletedResponse200 },
    detail: {
      tags: [],
      summary: 'Season Last Completed',
      description:
        'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
      operationId: 'SeasonLastCompleted',
    },
  },
)
