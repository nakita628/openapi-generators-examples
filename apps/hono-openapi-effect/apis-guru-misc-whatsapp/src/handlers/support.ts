import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const supportHandler = new Hono().get(
  '/support',
  describeRoute({
    deprecated: false,
    operationId: 'GetSupportInfo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: '',
      },
    },
    summary: 'Get-Support-Info',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
