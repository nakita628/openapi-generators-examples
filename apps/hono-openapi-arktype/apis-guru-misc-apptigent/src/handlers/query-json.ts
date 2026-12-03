import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

export const queryJsonHandler = new Hono().post(
  '/QueryJSON',
  describeRoute({
    description: 'Query a JSON object using a JSONPath expression',
    operationId: 'QueryJson',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Data - Query JSON',
    tags: ['Data'],
  }),
  validator('json', InputDataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
