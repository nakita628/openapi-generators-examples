import { t, type UnwrapSchema } from 'elysia'

export const SecdefModel = {
  getSecdefBody: t.Object({
    conid: t.Optional(
      t.Number({
        description: 'The internal IB identifier for the trading product specified as an integer.',
      }),
    ),
    currency: t.Optional(t.String({ description: 'The currency in which the given pair trades.' })),
    exchange: t.Optional(
      t.String({
        description: 'The exchange on which the trading product is listed (required for type=STK).',
      }),
    ),
    symbol: t.Optional(
      t.String({ description: 'The symbol that identifies the trading product.' }),
    ),
    type: t.Optional(t.String({ description: 'The instrument type of the contract (CASH).' })),
  }),
  getSecdefResponse200: t.Array(
    t.Object({
      CompanyName: t.Optional(t.String()),
      ContractId: t.Optional(t.Number()),
      Currency: t.Optional(t.String()),
      Exchange: t.Optional(t.String()),
      SecurityType: t.Optional(t.String()),
      Ticker: t.Optional(t.String()),
    }),
  ),
} as const

export type SecdefModel = { [k in keyof typeof SecdefModel]: UnwrapSchema<(typeof SecdefModel)[k]> }
