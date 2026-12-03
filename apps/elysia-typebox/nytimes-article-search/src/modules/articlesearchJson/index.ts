import { Elysia } from 'elysia'
import { DocSchema } from '../../components/schemas'
import { ArticlesearchJsonModel } from './model'

export const articlesearchJson = new Elysia()
  .model({ Doc: DocSchema })
  .get('/articlesearch.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArticlesearchJsonModel.getArticlesearchJsonQuery,
    response: { 200: ArticlesearchJsonModel.getArticlesearchJsonResponse200 },
    detail: {
      tags: ['Stories'],
      summary: 'Article Search',
      description: 'Article Search requests use the following URI structure:\n',
      operationId: 'getArticlesearch.json',
    },
  })
