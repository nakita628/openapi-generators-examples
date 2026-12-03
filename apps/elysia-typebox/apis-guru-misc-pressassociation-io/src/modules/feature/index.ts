import { Elysia } from 'elysia'
import { FeatureModel } from './model'

export const feature = new Elysia()
  .get('/feature', ({ query }) => { throw new Error('Not implemented') }, {
    query: FeatureModel.listFeaturesQuery,
    response: { 200: FeatureModel.listFeaturesResponse200 },
    detail: {
      tags: ['Feature'],
      summary: 'Feature Collection',
      description: 'Return a collection of Feature.',
      operationId: 'listFeatures',
      security: [{ apikey: [] }],
    },
  })
  .get('/feature/:featureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeatureModel.getFeatureParams,
    response: { 200: FeatureModel.getFeatureResponse200 },
    detail: {
      tags: ['Feature'],
      summary: 'Feature Detail',
      description: 'Return the content of the selected feature.',
      operationId: 'getFeature',
      security: [{ apikey: [] }],
    },
  })
