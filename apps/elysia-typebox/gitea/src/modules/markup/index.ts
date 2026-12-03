import { Elysia } from 'elysia'
import { APIErrorSchema, MarkupOptionSchema } from '../../components/schemas'
import { MarkupModel } from './model'

export const markup = new Elysia()
  .model({ APIError: APIErrorSchema, MarkupOption: MarkupOptionSchema })
  .post('/markup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkupOption',
    response: { 200: MarkupModel.renderMarkupResponse200, default: 'APIError' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Render a markup document as HTML',
      operationId: 'renderMarkup',
    },
  })
