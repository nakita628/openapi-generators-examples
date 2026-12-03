import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/pdf': { schema: resolver(type('File')) } },
        description: 'Your PDF file',
      },
    },
    summary: 'Generate a PDF from HTML or URL.',
  }),
  validator('json', type({ 'html?': 'string', key: 'string', 'url?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
