import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MarkdownOptionSchema, MarkdownRenderResponse, ErrorResponse } from '../components'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    describeRoute({
      operationId: 'renderMarkdown',
      responses: { '200': MarkdownRenderResponse, default: ErrorResponse },
      summary: 'Render a markdown document as HTML',
      tags: ['miscellaneous'],
    }),
    validator('json', Schema.toStandardSchemaV1(MarkdownOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/markdown/raw',
    describeRoute({
      operationId: 'renderMarkdownRaw',
      responses: { '200': MarkdownRenderResponse, default: ErrorResponse },
      summary: 'Render raw markdown as HTML',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
