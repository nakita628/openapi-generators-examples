import { Elysia, t } from 'elysia'
import { GzipModel } from './model'

export const gzip = new Elysia().get('/gzip', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns GZip-encoded data.',
    operationId: 'getGzip',
  },
})
