import { Elysia } from 'elysia'
import { CurrentweekModel } from './model'

export const currentweek = new Elysia().get('/:format/CurrentWeek', ({ params }) => { throw new Error('Not implemented') }, {
  params: CurrentweekModel.CurrentWeekParams,
  response: { 200: CurrentweekModel.CurrentWeekResponse200 },
  detail: { tags: [], summary: 'Current Week', operationId: 'CurrentWeek' },
})
