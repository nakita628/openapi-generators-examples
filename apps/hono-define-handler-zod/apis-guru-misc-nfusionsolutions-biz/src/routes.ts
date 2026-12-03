import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IntervalSchema = z.strictObject({
  change: z.number().nullable().exactOptional(),
  changePercent: z.number().nullable().exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  high: z.number().nullable().exactOptional(),
  last: z.number().nullable().exactOptional(),
  low: z.number().nullable().exactOptional(),
  open: z.number().nullable().exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Interval = z.infer<typeof IntervalSchema>

export const IntervalCollectionSchema = z.strictObject({
  baseCurrency: z.string().nullable().exactOptional(),
  intervals: z.array(IntervalSchema).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  symbol: z.string().nullable().exactOptional(),
})

export type IntervalCollection = z.infer<typeof IntervalCollectionSchema>

export const IntervalCollectionResponseSchema = z.strictObject({
  data: IntervalCollectionSchema.exactOptional(),
  error: z.string().nullable().exactOptional(),
  requestedCurrency: z.string().nullable().exactOptional(),
  requestedSymbol: z.string().nullable().exactOptional(),
  requestedUnitOfMeasure: z.string().nullable().exactOptional(),
  success: z.boolean().exactOptional(),
})

export type IntervalCollectionResponse = z.infer<typeof IntervalCollectionResponseSchema>

export const RateSchema = z.strictObject({
  symbol: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  value: z.number().nullable().exactOptional(),
})

export type Rate = z.infer<typeof RateSchema>

export const RateResponseSchema = z.strictObject({
  data: RateSchema.exactOptional(),
  error: z.string().nullable().exactOptional(),
  requestedCurrency: z.string().nullable().exactOptional(),
  requestedSymbol: z.string().nullable().exactOptional(),
  requestedUnitOfMeasure: z.string().nullable().exactOptional(),
  success: z.boolean().exactOptional(),
})

export type RateResponse = z.infer<typeof RateResponseSchema>

export const SummarySchema = z.strictObject({
  ask: z.number().nullable().exactOptional(),
  baseCurrency: z.string().nullable().exactOptional(),
  bid: z.number().nullable().exactOptional(),
  fiftyTwoWeekHigh: z.number().nullable().exactOptional(),
  fiftyTwoWeekLow: z.number().nullable().exactOptional(),
  fiftyTwoWeekPercentChange: z.number().nullable().exactOptional(),
  fourWeekPercentChange: z.number().nullable().exactOptional(),
  high: z.number().nullable().exactOptional(),
  last: z.number().nullable().exactOptional(),
  low: z.number().nullable().exactOptional(),
  oneDayChange: z.number().nullable().exactOptional(),
  oneDayPercentChange: z.number().nullable().exactOptional(),
  oneDayValue: z.number().nullable().exactOptional(),
  open: z.number().nullable().exactOptional(),
  symbol: z.string().nullable().exactOptional(),
  timeStamp: z.iso.datetime({ offset: true }).exactOptional(),
  twelveWeekPercentChange: z.number().nullable().exactOptional(),
  yearToDatePercentChange: z.number().nullable().exactOptional(),
})

export type Summary = z.infer<typeof SummarySchema>

export const SummaryResponseSchema = z.strictObject({
  data: SummarySchema.exactOptional(),
  error: z.string().nullable().exactOptional(),
  requestedCurrency: z.string().nullable().exactOptional(),
  requestedSymbol: z.string().nullable().exactOptional(),
  requestedUnitOfMeasure: z.string().nullable().exactOptional(),
  success: z.boolean().exactOptional(),
})

export type SummaryResponse = z.infer<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}

export const getApiV1CurrenciesHistoryHandler = defineHandler({
  query: z.object({
    pairs: z.string(),
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    interval: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(IntervalCollectionResponseSchema),
})

export const getApiV1CurrenciesHistorySupportedHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1CurrenciesRateHandler = defineHandler({
  query: z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(RateResponseSchema),
})

export const getApiV1CurrenciesRateSupportedHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1CurrenciesSummaryHandler = defineHandler({
  query: z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(SummaryResponseSchema),
})

export const getApiV1CurrenciesSummarySupportedHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1MetalsBenchmarkHistoryHandler = defineHandler({
  query: z.object({
    metals: z.string(),
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    interval: z.string().exactOptional(),
    historicalfx: z.stringbool().exactOptional(),
    currency: z.string().exactOptional(),
    unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsBenchmarkSummaryHandler = defineHandler({
  query: z.object({
    metals: z.string(),
    currency: z.string().exactOptional(),
    unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(SummaryResponseSchema),
})

export const getApiV1MetalsBenchmarkSupportedHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1MetalsSpotHistoryHandler = defineHandler({
  query: z.object({
    metals: z.string(),
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    interval: z.string().exactOptional(),
    historicalfx: z.stringbool().exactOptional(),
    currency: z.string().exactOptional(),
    unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotPerformanceHandler = defineHandler({
  query: z.object({
    metals: z.string(),
    currency: z.string().exactOptional(),
    unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotPerformanceAnnualHandler = defineHandler({
  query: z.object({
    metals: z.string(),
    currency: z.string().exactOptional(),
    unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    years: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotRatioHistoryHandler = defineHandler({
  query: z.object({
    pairs: z.string(),
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    interval: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotRatioSummaryHandler = defineHandler({
  query: z.object({ pairs: z.string(), format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(SummaryResponseSchema),
})

export const getApiV1MetalsSpotSummaryHandler = defineHandler({
  query: z.object({
    metals: z.string(),
    currency: z.string().exactOptional(),
    unitofmeasure: z.enum(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']).exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
  response: z.array(SummaryResponseSchema),
})

export const getApiV1MetalsSpotSupportedHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(z.string()),
})

export const getApiV1MetalsSupportedCurrencyHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  response: z.array(z.string()),
})
