import { Elysia, t } from 'elysia'
import { FeaturecategoriesModel } from './model'

export const featurecategories = new Elysia().get('/featureCategories', ({ query }) => { throw new Error('Not implemented') }, {
  query: FeaturecategoriesModel.getFeatureCategoriesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['feature taxonomy'],
    summary: 'Get all feature categories',
    description:
      'Gets a list of all feature categories used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    operationId: 'getFeatureCategories',
  },
})
