import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.pipe(v.object({}), v.description('OpenAPI 3.0 document.'))),
          },
        },
      },
      '304': NotModifiedResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
