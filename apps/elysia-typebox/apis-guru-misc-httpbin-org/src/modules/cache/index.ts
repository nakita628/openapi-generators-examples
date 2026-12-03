import { Elysia, t } from 'elysia'
import { CacheModel } from './model'

export const cache = new Elysia()
  .get('/cache', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CacheModel.getCacheHeaders,
    response: { 200: t.Void(), 304: t.Void() },
    detail: {
      tags: ['Response inspection'],
      summary:
        'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
      operationId: 'getCache',
    },
  })
  .get('/cache/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: CacheModel.getCacheByValueParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Response inspection'],
      summary: 'Sets a Cache-Control header for n seconds.',
      operationId: 'getCacheByValue',
    },
  })
