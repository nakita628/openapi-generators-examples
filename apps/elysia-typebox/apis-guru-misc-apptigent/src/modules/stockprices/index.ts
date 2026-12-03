import { Elysia } from 'elysia'
import {
  InputStockPricesSchema,
  OutputStockPriceSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { StockpricesModel } from './model'

export const stockprices = new Elysia()
  .model({
    InputStockPrices: InputStockPricesSchema,
    OutputStockPrice: OutputStockPriceSchema,
    OutputString: OutputStringSchema,
  })
  .post('/StockPrices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputStockPrices',
    response: { 200: 'OutputStockPrice', 400: 'OutputString' },
    detail: {
      tags: ['Finance'],
      summary: 'Finance - Stock prices',
      description: 'Get current and historical stock price information',
      operationId: 'StockPrices',
    },
  })
