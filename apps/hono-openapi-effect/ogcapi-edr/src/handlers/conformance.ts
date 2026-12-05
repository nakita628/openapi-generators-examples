import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ conformsTo: Schema.Array(Schema.String) })),
            ),
          },
          'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
