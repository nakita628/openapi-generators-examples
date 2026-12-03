import { Elysia, t } from 'elysia'
import { FeaturetypesModel } from './model'

export const featuretypes = new Elysia().get('/featureTypes', ({ query }) => { throw new Error('Not implemented') }, {
  query: FeaturetypesModel.getFeatureTypesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['feature taxonomy'],
    summary: 'Get all feature types',
    description:
      'Gets a list of all feature types used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    operationId: 'getFeatureTypes',
  },
})
