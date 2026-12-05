import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const conformanceHandler = new Hono().get(
  '/conformance',
  describeRoute({
    tags: ['Capabilities'],
    summary: 'Information about standards that this API conforms to',
    description:
      'List all requirements classes specified in a standard that the server conforms to',
    operationId: 'getRequirementsClasses',
    responses: {
      '200': {
        description: 'URIs of all requirements classes supported by the server',
        content: {
          'application/json': { schema: resolver(v.object({ conformsTo: v.array(v.string()) })) },
          'text/html': { schema: resolver(v.string()) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
