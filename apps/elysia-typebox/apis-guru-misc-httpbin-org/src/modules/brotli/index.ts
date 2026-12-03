import { Elysia, t } from 'elysia'
import { BrotliModel } from './model'

export const brotli = new Elysia().get('/brotli', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns Brotli-encoded data.',
    operationId: 'getBrotli',
  },
})
