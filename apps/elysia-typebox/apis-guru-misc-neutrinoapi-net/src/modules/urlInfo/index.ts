import { Elysia } from 'elysia'
import { APIErrorSchema, URLInfoResponseSchema } from '../../components/schemas'
import { UrlInfoModel } from './model'

export const urlInfo = new Elysia()
  .model({ APIError: APIErrorSchema, URLInfoResponse: URLInfoResponseSchema })
  .get('/url-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: UrlInfoModel.URLInfoQuery,
    response: {
      200: 'URLInfoResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['WWW'],
      summary: 'URL Info',
      description: 'Parse, analyze and retrieve content from the supplied URL',
      operationId: 'URLInfo',
    },
  })
