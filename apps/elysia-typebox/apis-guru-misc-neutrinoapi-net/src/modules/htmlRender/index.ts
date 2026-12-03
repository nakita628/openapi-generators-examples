import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { HtmlRenderModel } from './model'

export const htmlRender = new Elysia()
  .model({ APIError: APIErrorSchema })
  .post('/html-render', ({ body }) => { throw new Error('Not implemented') }, {
    body: HtmlRenderModel.HTMLRenderBody,
    response: {
      200: HtmlRenderModel.HTMLRenderResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Imaging'],
      summary: 'HTML Render',
      description: 'Render HTML content to PDF, JPG or PNG',
      operationId: 'HTMLRender',
    },
  })
