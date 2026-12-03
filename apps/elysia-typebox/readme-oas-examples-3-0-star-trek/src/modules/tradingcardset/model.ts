import { t, type UnwrapSchema } from 'elysia'

export const TradingcardsetModel = {
  getTradingCardSetQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getTradingCardSetSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postTradingCardSetSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postTradingCardSetSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Trading card set name' })),
    releaseYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the trading card set was released',
      }),
    ),
    releaseYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the trading card set was released',
      }),
    ),
    cardsPerPackFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of cards per deck',
      }),
    ),
    cardsPerPackTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of cards per deck',
      }),
    ),
    packsPerBoxFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of packs per box',
      }),
    ),
    packsPerBoxTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of packs per box',
      }),
    ),
    boxesPerCaseFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of boxes per case',
      }),
    ),
    boxesPerCaseTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of boxes per case',
      }),
    ),
    productionRunFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal production run',
      }),
    ),
    productionRunTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal production run',
      }),
    ),
    productionRunUnit: t.Optional(t.String({ description: 'Production run unit' })),
    cardWidthFrom: t.Optional(
      t.Numeric({ format: 'double', description: 'Minimal card width, in inches' }),
    ),
    cardWidthTo: t.Optional(
      t.Numeric({ format: 'double', description: 'Minimal card width, in inches' }),
    ),
    cardHeightFrom: t.Optional(
      t.Numeric({ format: 'double', description: 'Minimal card height, in inches' }),
    ),
    cardHeightTo: t.Optional(
      t.Numeric({ format: 'double', description: 'Minimal card height, in inches' }),
    ),
  }),
} as const

export type TradingcardsetModel = {
  [k in keyof typeof TradingcardsetModel]: UnwrapSchema<(typeof TradingcardsetModel)[k]>
}
