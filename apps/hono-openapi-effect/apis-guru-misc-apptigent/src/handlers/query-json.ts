import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

export const queryJsonHandler = new Hono().post(
  '/QueryJSON',
  describeRoute({
    description: 'Query a JSON object using a JSONPath expression',
    operationId: 'QueryJson',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Data - Query JSON',
    tags: ['Data'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputDataQuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
