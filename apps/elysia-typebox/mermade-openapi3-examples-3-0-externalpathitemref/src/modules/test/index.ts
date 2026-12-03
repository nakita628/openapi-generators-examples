import { Elysia, t } from 'elysia'
import { TestModel } from './model'

export const test = new Elysia().get('/test', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'getTest' },
})
