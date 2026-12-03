import { Elysia, t } from 'elysia'
import { UptodateModel } from './model'

export const uptodate = new Elysia().get('/uptodate', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['settings'], summary: 'is backend up to date', operationId: 'backendUptodate' },
})
