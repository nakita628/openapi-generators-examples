import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    operationId: 'getOpenApiSpec',
    summary: 'OpenAPI Specification',
    description:
      'Returns the resolved OpenAPI 3.1 spec as a single JSON document.\nUseful for generating client SDKs or feeding to documentation tools.\n',
    tags: ['System'],
    responses: {
      '200': {
        description: 'OpenAPI specification',
        content: { 'application/json': { schema: resolver(v.object({})) } },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                error: v.pipe(
                  v.string(),
                  v.description('Error message'),
                  v.metadata({ examples: ['Unauthorized'] }),
                ),
              }),
            ),
            example: { error: 'API key does not have read access to System' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
