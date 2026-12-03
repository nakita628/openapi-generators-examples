import { Elysia, t } from 'elysia'
import { OneOfComplexModel } from './model'

export const oneOfComplex = new Elysia().post('/one-of-complex', ({ body }) => { throw new Error('Not implemented') }, {
  body: OneOfComplexModel.postOneOfComplexBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'oneOf object with a complex schema',
    operationId: 'postOneOfComplex',
  },
})
