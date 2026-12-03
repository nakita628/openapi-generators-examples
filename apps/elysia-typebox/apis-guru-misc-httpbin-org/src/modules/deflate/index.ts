import { Elysia, t } from 'elysia'
import { DeflateModel } from './model'

export const deflate = new Elysia().get('/deflate', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns Deflate-encoded data.',
    operationId: 'getDeflate',
  },
})
