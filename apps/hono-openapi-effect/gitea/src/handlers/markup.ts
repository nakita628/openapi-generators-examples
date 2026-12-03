import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MarkupOptionSchema, MarkupRenderResponse, ErrorResponse } from '../components'

export const markupHandler = new Hono().post(
  '/markup',
  describeRoute({
    operationId: 'renderMarkup',
    responses: { '200': MarkupRenderResponse, default: ErrorResponse },
    summary: 'Render a markup document as HTML',
    tags: ['miscellaneous'],
  }),
  validator('json', Schema.toStandardSchemaV1(MarkupOptionSchema)),
  (c) => { throw new Error('Not implemented') },
)
