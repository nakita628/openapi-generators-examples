import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { NotModifiedResponse } from '../components'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    operationId: 'getOpenAPISpecJSON',
    tags: ['server'],
    security: [],
    summary: 'Get the OpenAPI document (JSON)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    responses: {
      '200': {
        description: 'The OpenAPI document.',
        headers: { ETag: { $ref: '#/components/headers/ETag' } },
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({}).annotate({ description: 'OpenAPI 3.0 document.' }),
              ),
            ),
          },
        },
      },
      '304': NotModifiedResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
