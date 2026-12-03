import { Elysia } from 'elysia'
import { APIErrorSchema, MarkdownOptionSchema } from '../../components/schemas'
import { MarkdownModel } from './model'

export const markdown = new Elysia()
  .model({ APIError: APIErrorSchema, MarkdownOption: MarkdownOptionSchema })
  .post('/markdown', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkdownOption',
    response: { 200: MarkdownModel.renderMarkdownResponse200, default: 'APIError' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Render a markdown document as HTML',
      operationId: 'renderMarkdown',
    },
  })
  .post('/markdown/raw', () => { throw new Error('Not implemented') }, {
    response: { 200: MarkdownModel.renderMarkdownRawResponse200, default: 'APIError' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Render raw markdown as HTML',
      operationId: 'renderMarkdownRaw',
    },
  })
