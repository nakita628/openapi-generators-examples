import { Elysia } from 'elysia'
import { ScheduleSchema, StadiumSchema } from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({ Schedule: ScheduleSchema, Stadium: StadiumSchema })
  .get('/:format/Schedules/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.ScheduleParams,
    response: { 200: SchedulesModel.ScheduleResponse200 },
    detail: {
      tags: [],
      summary: 'Schedule',
      description: 'Game schedule for a specified season.',
      operationId: 'Schedule',
    },
  })
