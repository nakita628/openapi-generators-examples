import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const contributeJsonHandler = new Hono().get(
  '/contribute.json',
  describeRoute({
    operationId: 'contribute',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
        },
        description: 'Return open source contributing information.',
      },
    },
    security: [],
    tags: ['Utilities'],
  }),
  (c) => { throw new Error('Not implemented') },
)
