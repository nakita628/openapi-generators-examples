import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProblemDetailsSchema } from '../components'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: 'Success',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
        },
        description: 'Not Found',
      },
    },
    tags: ['Netmon'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ macAddress: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
