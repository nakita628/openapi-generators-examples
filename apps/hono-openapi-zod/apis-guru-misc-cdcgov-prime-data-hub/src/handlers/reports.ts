import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ReportSchema } from '../components'

export const reportsHandler = new Hono().post(
  '/reports',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ReportSchema) } },
        description: 'OK',
      },
      '201': {
        content: { 'application/json': { schema: resolver(ReportSchema) } },
        description: 'Created. A report was created, but items may have been rejected.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ReportSchema) } },
        description: 'Invalid request. No report created.',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Post a report to the data hub',
  }),
  validator(
    'query',
    z.object({
      client: z.string(),
      option: z
        .enum([
          'ValidatePayload',
          'CheckConnections',
          'SendImmediately',
          'SkipSend',
          'SkipInvalidItems',
        ])
        .exactOptional(),
      default: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      routeTo: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
