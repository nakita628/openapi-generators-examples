import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/pdf': { schema: resolver(v.file()) } },
        description: 'Your PDF file',
      },
    },
    summary: 'Generate a PDF from HTML or URL.',
  }),
  validator(
    'json',
    v.object({ html: v.optional(v.string()), key: v.string(), url: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
