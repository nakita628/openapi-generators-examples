import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description:
      "An unauthenticated API to check if Rudder web application is up and running. Be careful: this API does not follow other Rudder's API convention: \n- it is not versioned, so the path is just `/api/status`;\n- it returns a plain text message.",
    operationId: 'none',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({ jsonSchemaExamples: ['OK\\\\n'] }),
              ),
            ),
          },
        },
        description: 'OK status message',
      },
    },
    summary: 'Check if Rudder is alive',
    tags: ['Status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
