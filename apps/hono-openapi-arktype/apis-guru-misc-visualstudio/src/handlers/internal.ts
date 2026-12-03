import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProblemDetailsSchema } from '../components'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type('string')) },
          'text/json': { schema: resolver(type('string')) },
          'text/plain': { schema: resolver(type('string')) },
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
  validator('query', type({ 'macAddress?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
