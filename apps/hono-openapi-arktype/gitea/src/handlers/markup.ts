import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { MarkupOptionSchema, MarkupRenderResponse, ErrorResponse } from '../components'

export const markupHandler = new Hono().post(
  '/markup',
  describeRoute({
    operationId: 'renderMarkup',
    responses: { '200': MarkupRenderResponse, default: ErrorResponse },
    summary: 'Render a markup document as HTML',
    tags: ['miscellaneous'],
  }),
  validator('json', MarkupOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
