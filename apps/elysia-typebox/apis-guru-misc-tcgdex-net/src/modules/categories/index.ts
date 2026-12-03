import { Elysia, t } from 'elysia'
import { CardResumeSchema, StringEndpointSchema } from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({ CardResume: CardResumeSchema, StringEndpoint: StringEndpointSchema })
  .get('/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: CategoriesModel.getCategoriesResponse200 },
    detail: { tags: ['filters'], operationId: 'getCategories' },
  })
  .get('/categories/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByCategoryParams,
    response: { 200: 'StringEndpoint', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getCategoriesByCategory' },
  })
