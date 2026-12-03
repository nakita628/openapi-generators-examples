import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const environmentVariablesHandler = new Hono().get(
  '/environment-variables',
  describeRoute({
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    responses: {
      '200': {
        description: 'Retrieve the environment variables as added in the Nango dashboard',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the environment variable',
                        jsonSchemaExamples: ['MY_SECRET_KEY'],
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The value of the environment variable',
                        jsonSchemaExamples: ['SK_373892NSHFNCOWFO...'],
                      }),
                    ),
                  }),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
