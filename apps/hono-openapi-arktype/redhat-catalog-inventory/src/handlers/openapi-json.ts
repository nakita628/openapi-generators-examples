import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    summary: 'Return this API document in JSON format',
    operationId: 'getDocumentation',
    responses: {
      '200': {
        description: 'The API document for this version of the API',
        content: { 'application/json': { schema: resolver(type({})) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
