import { Elysia } from 'elysia'
import { GameSchema } from '../../components/schemas'
import { ScheduleModel } from './model'

export const schedule = new Elysia()
  .model({ Game: GameSchema })
  .get('/:format/Schedule/:roundid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduleModel.ScheduleParams,
    response: { 200: ScheduleModel.ScheduleResponse200 },
    detail: { tags: [], summary: 'Schedule', description: 'Schedule', operationId: 'Schedule' },
  })
