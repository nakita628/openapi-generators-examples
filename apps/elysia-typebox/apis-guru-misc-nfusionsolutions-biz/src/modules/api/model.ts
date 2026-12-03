import { t, type UnwrapSchema } from 'elysia'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../../components/schemas'

export const ApiModel = {
  Currencies_History_GETQuery: t.Object({
    pairs: t.String(),
    start: t.Date(),
    end: t.Optional(t.Date()),
    interval: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Currencies_History_GETResponse200: t.Array(IntervalCollectionResponseSchema),
  Currencies_SupportedCurrencies_History_GETQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Currencies_SupportedCurrencies_History_GETResponse200: t.Array(t.String()),
  Currencies_Rate_GETQuery: t.Object({
    pairs: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Currencies_Rate_GETResponse200: t.Array(RateResponseSchema),
  Currencies_SupportedCurrencies_Rate_GETQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Currencies_SupportedCurrencies_Rate_GETResponse200: t.Array(t.String()),
  Currencies_Summary_GETQuery: t.Object({
    pairs: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Currencies_Summary_GETResponse200: t.Array(SummaryResponseSchema),
  Currencies_SupportedCurrencies_Summary_GETQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Currencies_SupportedCurrencies_Summary_GETResponse200: t.Array(t.String()),
  Metals_BenchmarkHistory_GETQuery: t.Object({
    metals: t.String(),
    start: t.Date(),
    end: t.Optional(t.Date()),
    interval: t.Optional(t.String()),
    historicalfx: t.Optional(t.Boolean()),
    currency: t.Optional(t.String()),
    unitofmeasure: t.Optional(
      t.UnionEnum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_BenchmarkHistory_GETResponse200: t.Array(IntervalCollectionResponseSchema),
  Metals_BenchmarkSummary_GETQuery: t.Object({
    metals: t.String(),
    currency: t.Optional(t.String()),
    unitofmeasure: t.Optional(
      t.UnionEnum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_BenchmarkSummary_GETResponse200: t.Array(SummaryResponseSchema),
  Metals_BenchmarkSupportedMetals_GETQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_BenchmarkSupportedMetals_GETResponse200: t.Array(t.String()),
  Metals_SpotHistory_GETQuery: t.Object({
    metals: t.String(),
    start: t.Date(),
    end: t.Optional(t.Date()),
    interval: t.Optional(t.String()),
    historicalfx: t.Optional(t.Boolean()),
    currency: t.Optional(t.String()),
    unitofmeasure: t.Optional(
      t.UnionEnum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SpotHistory_GETResponse200: t.Array(IntervalCollectionResponseSchema),
  Metals_SpotHistoricalPerformance_GETQuery: t.Object({
    metals: t.String(),
    currency: t.Optional(t.String()),
    unitofmeasure: t.Optional(
      t.UnionEnum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SpotHistoricalPerformance_GETResponse200: t.Array(IntervalCollectionResponseSchema),
  Metals_SpotAnnualHistoricalPerformance_GETQuery: t.Object({
    metals: t.String(),
    currency: t.Optional(t.String()),
    unitofmeasure: t.Optional(
      t.UnionEnum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    years: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Metals_SpotAnnualHistoricalPerformance_GETResponse200: t.Array(IntervalCollectionResponseSchema),
  Metals_SpotRatioHistory_GETQuery: t.Object({
    pairs: t.String(),
    start: t.Date(),
    end: t.Optional(t.Date()),
    interval: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SpotRatioHistory_GETResponse200: t.Array(IntervalCollectionResponseSchema),
  Metals_SpotRatioSummary_GETQuery: t.Object({
    pairs: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SpotRatioSummary_GETResponse200: t.Array(SummaryResponseSchema),
  Metals_SpotSummary_GETQuery: t.Object({
    metals: t.String(),
    currency: t.Optional(t.String()),
    unitofmeasure: t.Optional(
      t.UnionEnum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SpotSummary_GETResponse200: t.Array(SummaryResponseSchema),
  Metals_SpotSupportedMetals_GETQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SpotSupportedMetals_GETResponse200: t.Array(t.String()),
  Metals_SupportedCurrencies_Metals_GETQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  Metals_SupportedCurrencies_Metals_GETResponse200: t.Array(t.String()),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
