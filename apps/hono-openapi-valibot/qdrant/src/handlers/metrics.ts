import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    '# HELP app_info information about qdrant server\n# TYPE app_info gauge\napp_info{name="qdrant",version="0.11.1"} 1\n# HELP cluster_enabled is cluster support enabled\n# TYPE cluster_enabled gauge\ncluster_enabled 0\n# HELP collections_total number of collections\n# TYPE collections_total gauge\ncollections_total 1\n',
                  ],
                }),
              ),
            ),
          },
        },
      },
      '4XX': { description: 'error' },
    },
  }),
  validator(
    'query',
    v.object({
      anonymize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      per_collection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timeout: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '60',
        ),
        v.metadata({ default: 60 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
