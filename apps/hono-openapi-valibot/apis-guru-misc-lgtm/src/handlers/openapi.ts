import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const openapiHandler = new Hono().get(
  '/openapi',
  describeRoute({
    description:
      'Get the specification of this API in [OpenAPI](https://github.com/OAI/OpenAPI-Specification) format. This endpoint does not require an access token. This makes it easier for you to use the specification with third-party tools.',
    operationId: 'getSpec',
    responses: {
      '200': {
        content: { 'application/json': { examples: {}, schema: resolver(v.object({})) } },
        description: 'Success. Requested data returned.',
      },
    },
    summary: 'API specification',
    tags: ['API root'],
  }),
  (c) => { throw new Error('Not implemented') },
)
