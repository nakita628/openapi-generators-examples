import { Elysia } from 'elysia'
import { A2CDateTimeSchema, CategorySchema, ImageSchema } from '../../components/schemas'
import { CategoryInfoJsonModel } from './model'

export const categoryInfoJson = new Elysia()
  .model({ A2CDateTime: A2CDateTimeSchema, Category: CategorySchema, Image: ImageSchema })
  .get('/category.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoryInfoJsonModel.CategoryInfoQuery,
    response: { 200: CategoryInfoJsonModel.CategoryInfoResponse200 },
    detail: {
      tags: ['category'],
      description: 'Get category info about category ID*** or specify other category ID.',
      operationId: 'CategoryInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
