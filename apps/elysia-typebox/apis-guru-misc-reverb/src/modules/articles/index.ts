import { Elysia, t } from 'elysia'
import { ArticlesModel } from './model'

export const articles = new Elysia()
  .get('/articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArticlesModel.getArticlesQuery,
    response: { default: t.Void() },
    detail: { tags: ['articles'], operationId: 'getArticles' },
  })
  .get('/articles/categories', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'List of all article categories',
      description: 'List of all article categories',
      operationId: 'getArticlesCategories',
    },
  })
