import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'The root endpoint will provide you with an OpenAPI definition of MotaWord API.\n',
    operationId: 'getEndpoints',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'YAML representation of our OpenAPI definition.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Authentication error',
      },
    },
    security: [],
    summary: 'Available endpoints',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
