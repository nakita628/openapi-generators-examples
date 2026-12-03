import { Elysia } from 'elysia'
import { LastcompletedweekModel } from './model'

export const lastcompletedweek = new Elysia().get(
  '/:format/LastCompletedWeek',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: LastcompletedweekModel.WeekLastCompletedParams,
    response: { 200: LastcompletedweekModel.WeekLastCompletedResponse200 },
    detail: {
      tags: [],
      summary: 'Week Last Completed',
      description:
        'Number of the last completed week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
      operationId: 'WeekLastCompleted',
    },
  },
)
