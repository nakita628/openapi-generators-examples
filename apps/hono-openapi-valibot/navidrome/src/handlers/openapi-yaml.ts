import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { NotModifiedResponse } from '../components'

export const openapiYamlHandler = new Hono().get(
  '/openapi.yaml',
  describeRoute({
    operationId: 'getOpenAPISpecYAML',
    tags: ['server'],
    security: [],
    summary: 'Get the OpenAPI document (YAML)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    responses: {
      '200': {
        description: 'The OpenAPI document.',
        headers: { ETag: { $ref: '#/components/headers/ETag' } },
        content: {
          'application/yaml': {
            schema: resolver(v.pipe(v.object({}), v.description('OpenAPI 3.0 document.'))),
          },
        },
      },
      '304': NotModifiedResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
