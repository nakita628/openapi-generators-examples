import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { NewsModel } from './model'

export const news = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/News', ({ params }) => { throw new Error('Not implemented') }, {
    params: NewsModel.NewsParams,
    response: { 200: NewsModel.NewsResponse200 },
    detail: { tags: [], summary: 'News', operationId: 'News' },
  })
