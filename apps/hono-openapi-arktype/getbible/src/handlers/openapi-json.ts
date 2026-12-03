import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    summary: 'This document',
    description:
      'The OpenAPI description of this tree, written at the end of the build that produced it.',
    operationId: 'getOpenApi',
    responses: {
      '200': {
        description: 'OpenAPI 3.1 document',
        content: { 'application/json': { schema: resolver(type({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
