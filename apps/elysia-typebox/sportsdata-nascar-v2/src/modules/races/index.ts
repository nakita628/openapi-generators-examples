import { Elysia } from 'elysia'
import { RaceSchema } from '../../components/schemas'
import { RacesModel } from './model'

export const races = new Elysia()
  .model({ Race: RaceSchema })
  .get('/:format/races/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: RacesModel.RacesScheduleParams,
    response: { 200: RacesModel.RacesScheduleResponse200 },
    detail: { tags: [], summary: 'Races / Schedule', operationId: 'RacesSchedule' },
  })
