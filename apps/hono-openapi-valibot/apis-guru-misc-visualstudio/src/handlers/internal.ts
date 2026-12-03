import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProblemDetailsSchema } from '../components'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.string()) },
          'text/json': { schema: resolver(v.string()) },
          'text/plain': { schema: resolver(v.string()) },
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
  validator('query', v.partial(v.object({ macAddress: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
