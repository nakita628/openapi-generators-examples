import { Elysia, t } from 'elysia'
import { CreatebabelModel } from './model'

export const createbabel = new Elysia().get('/createbabel/:address', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: CreatebabelModel.ergoPayCreateBabelBoxParams,
  query: CreatebabelModel.ergoPayCreateBabelBoxQuery,
  response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
  detail: { tags: ['babel-fee-new-offer-controller'], operationId: 'ergoPayCreateBabelBox' },
})
