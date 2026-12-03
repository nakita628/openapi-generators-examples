import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
      },
      '503': ApiDisabledResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
