import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProblemDetailsSchema } from '../components'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.string()) },
          'text/json': { schema: resolver(z.string()) },
          'text/plain': { schema: resolver(z.string()) },
        },
        description: 'Success',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(ProblemDetailsSchema) },
          'text/json': { schema: resolver(ProblemDetailsSchema) },
          'text/plain': { schema: resolver(ProblemDetailsSchema) },
        },
        description: 'Not Found',
      },
    },
    tags: ['Netmon'],
  }),
  validator('query', z.object({ macAddress: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
