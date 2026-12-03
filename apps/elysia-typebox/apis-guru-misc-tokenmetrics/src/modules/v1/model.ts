import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  correlationQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  indicesQuery: t.Object({
    exchanges: t.Optional(t.String({ example: 'binance' })),
    timeHorizon: t.Optional(t.String({ example: 'daily' })),
    lowCap: t.Optional(t.String({ example: 'true' })),
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  investorGradesQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  marketIndicatorQuery: t.Object({
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  priceQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
    page: t.Optional(t.String({ example: '1' })),
  }),
  pricePredictionQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    date: t.Optional(t.String({ example: '2023-02-01' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  quantmetricsTier1Query: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    date: t.Optional(t.String({ example: '2023-02-01' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  quantmetricsTier2Query: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    date: t.Optional(t.String({ example: '2023-02-01' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  resistanceSupportQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  scenarioAnalysisQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  sentimentsQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  tokensQuery: t.Object({
    token_ids: t.Optional(t.String({ example: '3375, 3306' })),
    token_names: t.Optional(
      t.String({ example: 'Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi' }),
    ),
    token_symbols: t.Optional(t.String({ example: 'bds, bds, btc' })),
  }),
  traderGradesQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    startDate: t.Optional(t.String({ example: '2023-01-10' })),
    endDate: t.Optional(t.String({ example: '2023-01-11' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
  tradingIndicatorQuery: t.Object({
    tokens: t.Optional(t.String({ example: '3375, 3306' })),
    limit: t.Optional(t.String({ example: '1000' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
