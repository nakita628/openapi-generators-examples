import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputStockPricesSchema, OutputStockPriceSchema, OutputStringSchema } from '../components'

export const stockPricesHandler = new Hono().post(
  '/StockPrices',
  describeRoute({
    description: 'Get current and historical stock price information',
    operationId: 'StockPrices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OutputStockPriceSchema)),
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
    summary: 'Finance - Stock prices',
    tags: ['Finance'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputStockPricesSchema)),
  (c) => { throw new Error('Not implemented') },
)
