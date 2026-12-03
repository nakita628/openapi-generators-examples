import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const secdefRouter = t.router({
  getSecdef: t.procedure
    .input(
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
    )
    .output(
      type(
        type({
          'CompanyName?': 'string',
          'ContractId?': 'number',
          'Currency?': 'string',
          'Exchange?': 'string',
          'SecurityType?': 'string',
          'Ticker?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
