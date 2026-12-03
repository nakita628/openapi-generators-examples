import { Elysia } from 'elysia'
import { ForexModel } from './model'

export const forex = new Elysia().get('/forex/v1/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
  query: ForexModel.get_forex_v1_exchangesQuery,
  response: {
    200: ForexModel.get_forex_v1_exchangesResponse200,
    400: ForexModel.get_forex_v1_exchangesResponse400,
  },
  detail: {
    tags: ['global_forex'],
    description:
      'Global foreign exchange (FX) trading venues and market infrastructure, including electronic trading platforms, banks, and other institutions facilitating currency pair trading worldwide.',
    operationId: 'get_forex_v1_exchanges',
  },
})
