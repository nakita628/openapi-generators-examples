import { Elysia, t } from 'elysia'
import { ReferenceDataModel } from './model'

export const referenceData = new Elysia().get(
  '/reference-data/recommended-locations',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ReferenceDataModel.getRecommendedLocationQuery,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['recommended-locations'],
      summary: 'GET recommended destinations',
      operationId: 'getRecommendedLocation',
    },
  },
)
