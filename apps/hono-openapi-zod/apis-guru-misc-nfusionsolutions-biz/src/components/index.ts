import * as z from 'zod'

export const IntervalSchema = z
  .strictObject({
    change: z.number().nullable().exactOptional(),
    changePercent: z.number().nullable().exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    high: z.number().nullable().exactOptional(),
    last: z.number().nullable().exactOptional(),
    low: z.number().nullable().exactOptional(),
    open: z.number().nullable().exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Interval' })

export type Interval = z.infer<typeof IntervalSchema>

export const IntervalCollectionSchema = z
  .strictObject({
    baseCurrency: z.string().nullable().exactOptional(),
    intervals: z.array(IntervalSchema).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    symbol: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'IntervalCollection' })

export type IntervalCollection = z.infer<typeof IntervalCollectionSchema>

export const IntervalCollectionResponseSchema = z
  .strictObject({
    data: IntervalCollectionSchema.exactOptional(),
    error: z.string().nullable().exactOptional(),
    requestedCurrency: z.string().nullable().exactOptional(),
    requestedSymbol: z.string().nullable().exactOptional(),
    requestedUnitOfMeasure: z.string().nullable().exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'IntervalCollectionResponse' })

export type IntervalCollectionResponse = z.infer<typeof IntervalCollectionResponseSchema>

export const RateSchema = z
  .strictObject({
    symbol: z.string().nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    value: z.number().nullable().exactOptional(),
  })
  .meta({ ref: 'Rate' })

export type Rate = z.infer<typeof RateSchema>

export const RateResponseSchema = z
  .strictObject({
    data: RateSchema.exactOptional(),
    error: z.string().nullable().exactOptional(),
    requestedCurrency: z.string().nullable().exactOptional(),
    requestedSymbol: z.string().nullable().exactOptional(),
    requestedUnitOfMeasure: z.string().nullable().exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RateResponse' })

export type RateResponse = z.infer<typeof RateResponseSchema>

export const SummarySchema = z
  .strictObject({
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
  .meta({ ref: 'Summary' })

export type Summary = z.infer<typeof SummarySchema>

export const SummaryResponseSchema = z
  .strictObject({
    data: SummarySchema.exactOptional(),
    error: z.string().nullable().exactOptional(),
    requestedCurrency: z.string().nullable().exactOptional(),
    requestedSymbol: z.string().nullable().exactOptional(),
    requestedUnitOfMeasure: z.string().nullable().exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SummaryResponse' })

export type SummaryResponse = z.infer<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}
