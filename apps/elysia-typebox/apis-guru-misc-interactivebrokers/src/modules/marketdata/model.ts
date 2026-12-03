import { t, type UnwrapSchema } from 'elysia'

export const MarketdataModel = {
  getMarketdataExchange_componentsResponse200: t.Array(
    t.Object({
      Complete: t.Optional(t.Boolean()),
      ConId: t.Optional(t.Number()),
      mapping: t.Optional(
        t.Array(
          t.Object({
            bit: t.Optional(t.Number()),
            code: t.Optional(t.String()),
            exchange: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
  getMarketdataSnapshotBody: t.Array(
    t.Object({
      conid: t.Optional(
        t.Number({
          description:
            'The internal IB identifier for the trading product specified as an integer.',
        }),
      ),
      currency: t.Optional(
        t.String({ description: 'The currency in which the given pair trades.' }),
      ),
      exchange: t.Optional(
        t.String({
          description:
            'The exchange on which the trading product is listed (required for type=STK).',
        }),
      ),
      symbol: t.Optional(
        t.String({ description: 'The symbol that identifies the trading product.' }),
      ),
      type: t.Optional(t.String({ description: 'The instrument type of the contract (CASH).' })),
    }),
  ),
  getMarketdataSnapshotResponse200: t.Array(
    t.Object({
      Bid: t.Optional(
        t.Object({
          market: t.Optional(t.Number()),
          price: t.Optional(t.Number()),
          size: t.Optional(t.Number()),
        }),
      ),
      Closing: t.Optional(t.Object({ price: t.Optional(t.Number()) })),
      Complete: t.Optional(t.Boolean()),
      Conid: t.Optional(t.String()),
      Offer: t.Optional(
        t.Object({
          market: t.Optional(t.Number()),
          price: t.Optional(t.Number()),
          size: t.Optional(t.Number()),
        }),
      ),
      Temporality: t.Optional(
        t.UnionEnum([0, 1], {
          description: '0 = Real time data\n1 = Delayed data\n',
          default: undefined,
        }),
      ),
      Trade: t.Optional(
        t.Object({
          market: t.Optional(t.Number()),
          price: t.Optional(t.Number()),
          size: t.Optional(t.Number()),
          time: t.Optional(t.Number()),
        }),
      ),
    }),
  ),
} as const

export type MarketdataModel = {
  [k in keyof typeof MarketdataModel]: UnwrapSchema<(typeof MarketdataModel)[k]>
}
