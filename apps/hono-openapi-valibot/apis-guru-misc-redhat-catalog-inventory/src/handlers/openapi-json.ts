import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    operationId: 'getDocumentation',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'The API document for this version of the API',
      },
    },
    summary: 'Return this API document in JSON format',
  }),
  (c) => { throw new Error('Not implemented') },
)
