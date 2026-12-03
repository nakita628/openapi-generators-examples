import { Elysia, t } from 'elysia'
import { DateSchema, MuseumDailyHoursSchema, MuseumHoursSchema } from '../../components/schemas'
import { MuseumHoursModel } from './model'

export const museumHours = new Elysia()
  .model({
    Date: DateSchema,
    MuseumDailyHours: MuseumDailyHoursSchema,
    MuseumHours: MuseumHoursSchema,
  })
  .get('/museum-hours', ({ query }) => { throw new Error('Not implemented') }, {
    query: MuseumHoursModel.getMuseumHoursQuery,
    response: { 200: 'MuseumHours', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Operations'],
      summary: 'Get museum hours',
      description: 'Get upcoming museum operating hours.',
      operationId: 'getMuseumHours',
    },
  })
