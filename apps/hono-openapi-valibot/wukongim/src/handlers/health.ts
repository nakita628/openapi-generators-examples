import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    tags: ['System'],
    responses: {
      '200': {
        description: 'Server is healthy',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
            ),
          },
        },
      },
      '500': {
        description: 'Server is unhealthy',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  status: v.pipe(v.string(), v.metadata({ examples: ['error'] })),
                  message: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Cluster status check failed'] }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
