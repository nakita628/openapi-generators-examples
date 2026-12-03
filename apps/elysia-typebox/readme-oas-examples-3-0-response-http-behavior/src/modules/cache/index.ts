import { Elysia, t } from 'elysia'
import { CacheModel } from './model'

export const cache = new Elysia().get('/cache', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: CacheModel.cachedHeaders,
  response: { default: t.Void() },
  detail: {
    tags: [],
    summary: 'Load a file with caching headers',
    description:
      'Making this request without these parameters should make an uncached request. When you provide `if-modified-since` or `if-none-match` you should return a `304 Not Modified`.',
    operationId: 'cached',
    security: [{ api_key: [] }],
  },
})
