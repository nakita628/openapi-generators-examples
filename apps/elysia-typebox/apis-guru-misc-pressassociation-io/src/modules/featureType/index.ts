import { Elysia } from 'elysia'
import { FeatureTypeModel } from './model'

export const featureType = new Elysia().get('/feature-type', () => { throw new Error('Not implemented') }, {
  response: { 200: FeatureTypeModel.listFeatureTypesResponse200 },
  detail: {
    tags: ['Feature'],
    summary: 'Feature Type Collection',
    description: 'Return a collection of Feature Types.',
    operationId: 'listFeatureTypes',
    security: [{ apikey: [] }],
  },
})
