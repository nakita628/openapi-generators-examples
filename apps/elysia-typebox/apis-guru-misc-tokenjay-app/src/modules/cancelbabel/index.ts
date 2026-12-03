import { Elysia, t } from 'elysia'
import { CancelbabelModel } from './model'

export const cancelbabel = new Elysia().get('/cancelbabel/:boxId', ({ params }) => { throw new Error('Not implemented') }, {
  params: CancelbabelModel.ergoPayCreateBabelBox_1Params,
  response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
  detail: { tags: ['babel-fee-controller'], operationId: 'ergoPayCreateBabelBox_1' },
})
