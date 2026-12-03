import { Elysia } from 'elysia'
import { CurrentweekModel } from './model'

export const currentweek = new Elysia().get('/:format/CurrentWeek', ({ params }) => { throw new Error('Not implemented') }, {
  params: CurrentweekModel.WeekCurrentParams,
  response: { 200: CurrentweekModel.WeekCurrentResponse200 },
  detail: {
    tags: [],
    summary: 'Week Current',
    description:
      'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    operationId: 'WeekCurrent',
  },
})
