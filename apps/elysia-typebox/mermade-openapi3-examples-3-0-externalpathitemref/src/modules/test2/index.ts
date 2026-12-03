import { Elysia, t } from 'elysia'
import { Test2Model } from './model'

export const test2 = new Elysia().get('/test2', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'getTest2' },
})
