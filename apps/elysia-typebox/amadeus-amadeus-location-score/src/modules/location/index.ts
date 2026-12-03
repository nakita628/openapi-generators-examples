import { Elysia, t } from 'elysia'
import { LocationModel } from './model'

export const location = new Elysia().get(
  '/location/analytics/category-rated-areas',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: LocationModel.getCategoryRatedAreasQuery,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['category-rated-areas'],
      summary: 'GET category rated areas',
      operationId: 'get-category-rated-areas',
    },
  },
)
