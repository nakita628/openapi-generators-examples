import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'Status',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({
                  jsonSchemaExamples: ['DELIVERED\n2020-01-09 15:41:30.656\n'],
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['status'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ msg_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
