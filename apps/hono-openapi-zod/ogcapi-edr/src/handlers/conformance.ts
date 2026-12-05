import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
          'application/json': { schema: resolver(z.object({ conformsTo: z.array(z.string()) })) },
          'text/html': { schema: resolver(z.string()) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
