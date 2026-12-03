import { t, type UnwrapSchema } from 'elysia'

export const TradingcardModel = {
  getTradingCardQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getTradingCardSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postTradingCardSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postTradingCardSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Trading card name' })),
    tradingCardDeckUid: t.Optional(t.String({ description: 'UID of trading card deck' })),
    tradingCardSetUid: t.Optional(t.String({ description: 'UID of trading card set' })),
  }),
} as const

export type TradingcardModel = {
  [k in keyof typeof TradingcardModel]: UnwrapSchema<(typeof TradingcardModel)[k]>
}
