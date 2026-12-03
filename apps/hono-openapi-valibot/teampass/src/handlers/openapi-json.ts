import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ApiDisabledResponse } from '../components'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    operationId: 'getOpenApiSpec',
    summary: 'This OpenAPI 3.1 contract',
    security: [],
    responses: {
      '200': {
        description: 'The OpenAPI document',
        content: { 'application/json': { schema: resolver(v.object({})) } },
      },
      '503': ApiDisabledResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
