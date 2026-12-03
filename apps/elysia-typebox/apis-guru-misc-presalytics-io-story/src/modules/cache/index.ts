import { Elysia, t } from 'elysia'
import { CachePostRequestSchema, ProblemDetailSchema } from '../../components/schemas'
import { CacheModel } from './model'

export const cache = new Elysia()
  .model({ CachePostRequest: CachePostRequestSchema, ProblemDetail: ProblemDetailSchema })
  .post('/cache', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CachePostRequest',
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Cache'],
      summary: 'Cache: Store Subdocument',
      description:
        'An endpoint for Presalytics Renderers to cache html subdocuments for subsequent retrieval by the browser.  Documents Are retrieved via token expire after 1 minute.',
      operationId: 'cache_post',
    },
  })
  .get('/cache/:nonce', ({ params }) => { throw new Error('Not implemented') }, {
    params: CacheModel.cache_nonce_getParams,
    response: { 200: t.Void(), 401: 'ProblemDetail', 403: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Cache'],
      summary: 'Cache: Get Subdocument',
      description:
        'An endpoint for broswer retreive html documents that were cached durin the rendering process via a nonce (token)',
      operationId: 'cache_nonce_get',
    },
  })
