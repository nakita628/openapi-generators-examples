import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const marketdataRouter = t.router({
  getMarketdataExchangeComponents: t.procedure
    .output(
      type(
        type({
          'Complete?': 'boolean',
          'ConId?': 'number',
          'mapping?': type(
            type({ 'bit?': 'number', 'code?': 'string', 'exchange?': 'string' }),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketdataSnapshot: t.procedure
    .input(
      type(
        type({
          'conid?': type('number').describe(
            'The internal IB identifier for the trading product specified as an integer.',
          ),
          'currency?': type('string').describe('The currency in which the given pair trades.'),
          'exchange?': type('string').describe(
            'The exchange on which the trading product is listed (required for type=STK).',
          ),
          'symbol?': type('string').describe('The symbol that identifies the trading product.'),
          'type?': type('string').describe('The instrument type of the contract (CASH).'),
        }),
      ).array(),
    )
    .output(
      type(
        type({
          'Bid?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
          'Closing?': type({ 'price?': 'number' }),
          'Complete?': 'boolean',
          'Conid?': 'string',
          'Offer?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
          'Temporality?': type('0 | 1').describe('0 = Real time data\n1 = Delayed data\n'),
          'Trade?': type({
            'market?': 'number',
            'price?': 'number',
            'size?': 'number',
            'time?': 'number',
          }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
