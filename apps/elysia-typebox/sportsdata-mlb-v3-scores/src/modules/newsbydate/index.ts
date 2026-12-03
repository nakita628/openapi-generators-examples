import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { NewsbydateModel } from './model'

export const newsbydate = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/NewsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: NewsbydateModel.NewsByDateParams,
    response: { 200: NewsbydateModel.NewsByDateResponse200 },
    detail: { tags: [], summary: 'News by Date', operationId: 'NewsByDate' },
  })
