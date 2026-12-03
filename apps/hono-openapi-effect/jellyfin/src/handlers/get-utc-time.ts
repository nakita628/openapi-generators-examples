import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UtcTimeResponseSchema } from '../components'

export const getUtcTimeHandler = new Hono().get(
  '/GetUtcTime',
  describeRoute({
    tags: ['System'],
    summary: 'Gets the current UTC time.',
    operationId: 'GetUtcTime',
    responses: {
      '200': {
        description: 'Time returned.',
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
      },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
