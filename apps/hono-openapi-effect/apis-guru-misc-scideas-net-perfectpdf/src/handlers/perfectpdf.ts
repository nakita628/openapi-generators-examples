import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InlineResponse200Schema, PerfectpdfApiBodySchema } from '../components'

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  describeRoute({
    responses: {
      '200': {
        content: {
          'text/html': { schema: resolver(Schema.toStandardSchemaV1(InlineResponse200Schema)) },
        },
        description: 'Either a PDF document or an error message',
      },
    },
    summary: 'Returns PDF document.',
  }),
  validator('json', Schema.toStandardSchemaV1(PerfectpdfApiBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
