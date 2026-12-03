import { Elysia, t } from 'elysia'
import { FeatureclassesModel } from './model'

export const featureclasses = new Elysia().get('/featureClasses', ({ query }) => { throw new Error('Not implemented') }, {
  query: FeatureclassesModel.getFeatureClassesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['feature taxonomy'],
    summary: 'Get all feature classes',
    description:
      'Gets a list of all feature classes used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    operationId: 'getFeatureClasses',
  },
})
