import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { _401Response, _429Response } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Health check',
    description: 'Health check',
    responses: {
      '200': {
        description: 'The service is healthy',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
      '401': _401Response,
      '429': _429Response,
      '503': {
        description: 'The service is starting up or draining',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
