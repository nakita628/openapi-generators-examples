import { t, type UnwrapSchema } from 'elysia'

export const TradingcarddeckModel = {
  getTradingCardDeckQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getTradingCardDeckSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postTradingCardDeckSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postTradingCardDeckSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Trading card deck name' })),
    tradingCardSetUid: t.Optional(t.String({ description: 'UID of trading card set' })),
  }),
} as const

export type TradingcarddeckModel = {
  [k in keyof typeof TradingcarddeckModel]: UnwrapSchema<(typeof TradingcarddeckModel)[k]>
}
