import { Elysia } from 'elysia'
import { ScheduleModel } from './model'

export const schedule = new Elysia().get('/schedule', ({ query }) => { throw new Error('Not implemented') }, {
  query: ScheduleModel.listScheduleQuery,
  response: { 200: ScheduleModel.listScheduleResponse200 },
  detail: {
    tags: ['Schedule'],
    summary: 'Schedule Collection',
    description:
      'The schedule endpoint produces a linear TV schedule for a given channel and date range.\n\n - The date range supplied must be no larger than 21 days.\n - If no end data is passed the API will default to start date + 24 hours.',
    operationId: 'listSchedule',
    security: [{ apikey: [] }],
  },
})
