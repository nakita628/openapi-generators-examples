import { Elysia } from 'elysia'
import { SchedulesModel } from './model'

export const schedules = new Elysia().post('/schedules/preview', ({ body }) => { throw new Error('Not implemented') }, {
  body: SchedulesModel.previewScheduleBody,
  response: { 200: SchedulesModel.previewScheduleResponse200 },
  detail: { tags: ['schedule'], summary: 'preview schedule', operationId: 'previewSchedule' },
})
