import { t, type UnwrapSchema } from 'elysia'

export const CommerceModel = {
  getCommercePriceBooks202609PriceBooksCommercePriceBooks202609BetaPriceBooksQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getCommercePriceBooks202609PriceBooksPriceBookIdParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCommercePriceBooks202609PriceBooksPriceBookIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  deleteCommercePriceBooks202609PriceBooksPriceBookIdParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  postCommercePriceBooks202609PriceBooksPriceBookIdActivateParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsParams:
    t.Object({
      priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      limit: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsParams:
    t.Object({
      priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsBatchArchiveParams:
    t.Object({
      priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsBatchCreateParams:
    t.Object({
      priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsBatchUpdateParams:
    t.Object({
      priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsPriceBookItemIdParams:
    t.Object({
      priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
      priceBookItemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdCommercePriceBooks202609BetaPriceBooksPriceBookIdItemsPriceBookItemIdQuery:
    t.Object({
      archived: t.Optional(t.Boolean({ example: null })),
      properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    priceBookItemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    priceBookItemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  postCommercePriceBooks202609PriceBooksPriceBookIdValidateParams: t.Object({
    priceBookId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type CommerceModel = {
  [k in keyof typeof CommerceModel]: UnwrapSchema<(typeof CommerceModel)[k]>
}
