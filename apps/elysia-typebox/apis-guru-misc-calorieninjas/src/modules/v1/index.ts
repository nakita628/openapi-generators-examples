import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia().get('/v1/nutrition', ({ query }) => { throw new Error('Not implemented') }, {
  query: V1Model.getV1NutritionQuery,
  response: { default: t.Void() },
  detail: {
    tags: [],
    summary: 'Get nutrition text for an input string containing food and beverage words.',
    description:
      'Returns a list of food item nutrition facts extracted from an input string containing food and beverage words. ',
    operationId: 'getV1Nutrition',
  },
})
