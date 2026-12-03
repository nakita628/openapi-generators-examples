import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    summary: 'Collect Prometheus metrics data',
    description:
      'Collect metrics data including app info, collections info, cluster info and statistics',
    operationId: 'metrics',
    tags: ['Service'],
    responses: {
      '200': {
        description: 'Metrics data in Prometheus format',
        content: {
          'text/plain': {
            schema: resolver(
              z
                .string()
                .meta({
                  examples: [
                    '# HELP app_info information about qdrant server\n# TYPE app_info gauge\napp_info{name="qdrant",version="0.11.1"} 1\n# HELP cluster_enabled is cluster support enabled\n# TYPE cluster_enabled gauge\ncluster_enabled 0\n# HELP collections_total number of collections\n# TYPE collections_total gauge\ncollections_total 1\n',
                  ],
                }),
            ),
          },
        },
      },
      '4XX': { description: 'error' },
    },
  }),
  validator(
    'query',
    z.object({
      anonymize: z.stringbool().exactOptional(),
      per_collection: z.stringbool().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(60)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
