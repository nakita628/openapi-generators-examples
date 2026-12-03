import { Elysia } from 'elysia'
import { UpcomingweekModel } from './model'

export const upcomingweek = new Elysia().get('/:format/UpcomingWeek', ({ params }) => { throw new Error('Not implemented') }, {
  params: UpcomingweekModel.WeekUpcomingParams,
  response: { 200: UpcomingweekModel.WeekUpcomingResponse200 },
  detail: {
    tags: [],
    summary: 'Week Upcoming',
    description:
      'Number of the upcoming week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    operationId: 'WeekUpcoming',
  },
})
