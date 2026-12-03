import { Elysia, t } from 'elysia'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .get('/categories/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoryParams,
    headers: CategoriesModel.getCategoryHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories'],
      summary: 'Get category',
      description: 'Returns the category with this slug',
      operationId: 'getCategory',
      security: [{ apiKey: [] }],
    },
  })
  .get('/categories/:slug/docs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoryDocsParams,
    headers: CategoriesModel.getCategoryDocsHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Categories'],
      summary: 'Get docs for category',
      description: 'Returns the docs and children docs within this category',
      operationId: 'getCategoryDocs',
      security: [{ apiKey: [] }],
    },
  })
