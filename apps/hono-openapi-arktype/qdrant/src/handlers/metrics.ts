import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
      '4XX': { description: 'error' },
    },
  }),
  validator(
    'query',
    type({
      'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_collection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
