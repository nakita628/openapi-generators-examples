import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'It "status" == true then API is up, else the API is down',
    operationId: 'Get the status of the API service',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              statusFalse: { value: { status: false } },
              statusTrue: { value: { status: true } },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) }),
              ),
            ),
          },
        },
        description: 'Successful Response',
      },
      '404': { description: 'Not Found' },
    },
    summary: 'Status',
  }),
  (c) => { throw new Error('Not implemented') },
)
