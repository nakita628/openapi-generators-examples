import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/pdf': { schema: resolver(z.file()) } },
        description: 'Your PDF file',
      },
    },
    summary: 'Generate a PDF from HTML or URL.',
  }),
  validator(
    'json',
    z.object({
      html: z.string().exactOptional(),
      key: z.string(),
      url: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
