import { Elysia } from 'elysia'
import {
  InputMarketIndexSchema,
  OutputMarketIndexSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { MarketindexModel } from './model'

export const marketindex = new Elysia()
  .model({
    InputMarketIndex: InputMarketIndexSchema,
    OutputMarketIndex: OutputMarketIndexSchema,
    OutputString: OutputStringSchema,
  })
  .post('/MarketIndex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputMarketIndex',
    response: { 200: 'OutputMarketIndex', 400: 'OutputString' },
    detail: {
      tags: ['Finance'],
      summary: 'Finance - Market index',
      description: 'Get current and historical market index information',
      operationId: 'MarketIndex',
    },
  })
