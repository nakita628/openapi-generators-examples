import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { HtmlCleanModel } from './model'

export const htmlClean = new Elysia()
  .model({ APIError: APIErrorSchema })
  .post('/html-clean', ({ body }) => { throw new Error('Not implemented') }, {
    body: HtmlCleanModel.HTMLCleanBody,
    response: {
      200: HtmlCleanModel.HTMLCleanResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['WWW'],
      summary: 'HTML Clean',
      description: 'Clean and sanitize untrusted HTML',
      operationId: 'HTMLClean',
    },
  })
