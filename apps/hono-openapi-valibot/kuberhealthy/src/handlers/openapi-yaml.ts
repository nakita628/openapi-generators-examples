import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const openapiYamlHandler = new Hono().get(
  '/openapi.yaml',
  describeRoute({
    summary: 'Get OpenAPI specification',
    responses: {
      '200': {
        description: 'OpenAPI specification in YAML',
        content: { 'application/yaml': { schema: resolver(v.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
