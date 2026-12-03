import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InlineResponse200Schema, PerfectpdfApiBodySchema } from '../components'

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  describeRoute({
    responses: {
      '200': {
        content: { 'text/html': { schema: resolver(InlineResponse200Schema) } },
        description: 'Either a PDF document or an error message',
      },
    },
    summary: 'Returns PDF document.',
  }),
  validator('json', PerfectpdfApiBodySchema),
  (c) => { throw new Error('Not implemented') },
)
