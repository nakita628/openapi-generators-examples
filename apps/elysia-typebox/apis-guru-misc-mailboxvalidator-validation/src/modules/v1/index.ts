import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia().get('/v1/validation/single', ({ query }) => { throw new Error('Not implemented') }, {
  query: V1Model.getV1ValidationSingleQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description:
      'The Single Validation API does validation on a single email address and returns all the validation results in either JSON or XML format.',
    operationId: 'getV1ValidationSingle',
  },
})
