import { Elysia, t } from 'elysia'
import { NestedtestModel } from './model'

export const nestedtest = new Elysia().put('/nestedTest', ({ body }) => { throw new Error('Not implemented') }, {
  body: NestedtestModel.putNestedTestBody,
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'putNestedTest' },
})
