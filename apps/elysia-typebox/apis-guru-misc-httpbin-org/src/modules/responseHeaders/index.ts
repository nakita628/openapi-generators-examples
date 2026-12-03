import { Elysia, t } from 'elysia'
import { ResponseHeadersModel } from './model'

export const responseHeaders = new Elysia()
  .get('/response-headers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResponseHeadersModel.getResponseHeadersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Response inspection'],
      summary: 'Returns a set of response headers from the query string.',
      operationId: 'getResponseHeaders',
    },
  })
  .post('/response-headers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResponseHeadersModel.postResponseHeadersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Response inspection'],
      summary: 'Returns a set of response headers from the query string.',
      operationId: 'postResponseHeaders',
    },
  })
