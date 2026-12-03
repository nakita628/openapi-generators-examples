import { Elysia, t } from 'elysia'
import { FeaturesModel } from './model'

export const features = new Elysia().get('/features/:featureId', ({ params }) => { throw new Error('Not implemented') }, {
  params: FeaturesModel.getFeaturesByFeatureIdParams,
  response: { 200: t.Void(), 404: t.Void() },
  detail: {
    tags: ['feature'],
    summary: 'Get a feature by its featureId',
    description: 'Get information about the geographical feature with the specified featureId.',
    operationId: 'getFeaturesByFeatureId',
  },
})
