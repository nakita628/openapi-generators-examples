import { Elysia, t } from 'elysia'
import { MobileModel } from './model'

export const mobile = new Elysia().get('/mobile', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['mobile'], summary: 'List mobile accounts', operationId: 'getMobile' },
})
