import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { InsightsCommonMetricTypeSchema, InsightsTopQueries200Response } from '../components'

export const insightsHandler = new Hono().get(
  '/_insights/top_queries',
  describeRoute({
    operationId: 'insights.top_queries.0',
    description:
      'Retrieves the top queries based on the given metric type (latency, CPU, or memory).',
    responses: { '200': InsightsTopQueries200Response },
  }),
  validator(
    'query',
    z.object({
      type: InsightsCommonMetricTypeSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
