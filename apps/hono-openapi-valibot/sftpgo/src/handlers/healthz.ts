import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    security: [],
    servers: [{ url: 'https://raw.githubusercontent.com/' }],
    tags: ['healthcheck'],
    summary: 'health check',
    description:
      'This endpoint can be used to check if the application is running and responding to requests',
    operationId: 'healthz',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'text/plain; charset=utf-8': {
            schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
