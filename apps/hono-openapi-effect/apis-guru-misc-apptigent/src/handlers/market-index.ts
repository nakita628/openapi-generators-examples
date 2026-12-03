import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputMarketIndexSchema, OutputMarketIndexSchema, OutputStringSchema } from '../components'

export const marketIndexHandler = new Hono().post(
  '/MarketIndex',
  describeRoute({
    description: 'Get current and historical market index information',
    operationId: 'MarketIndex',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputMarketIndexSchema)),
          },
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
    summary: 'Finance - Market index',
    tags: ['Finance'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputMarketIndexSchema)),
  (c) => { throw new Error('Not implemented') },
)
