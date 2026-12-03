import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UtcTimeResponseSchema } from '../components'

export const getUtcTimeHandler = new Hono().get(
  '/GetUtcTime',
  describeRoute({
    operationId: 'GetUtcTime',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UtcTimeResponseSchema)),
          },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(UtcTimeResponseSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(UtcTimeResponseSchema)),
          },
        },
        description: 'Time returned.',
      },
    },
    summary: 'Gets the current UTC time.',
    tags: ['TimeSync'],
  }),
  (c) => { throw new Error('Not implemented') },
)
