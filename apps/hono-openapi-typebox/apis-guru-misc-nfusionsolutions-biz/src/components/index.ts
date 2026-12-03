import { Type, type Static } from 'typebox'

export const IntervalSchema = Type.Object(
  {
    change: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    changePercent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    high: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    low: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    open: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Interval', additionalProperties: false },
)

export type Interval = Static<typeof IntervalSchema>

export const IntervalCollectionSchema = Type.Object(
  {
    baseCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    intervals: Type.Optional(Type.Union([Type.Array(IntervalSchema), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    symbol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IntervalCollection', additionalProperties: false },
)

export type IntervalCollection = Static<typeof IntervalCollectionSchema>

export const IntervalCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(IntervalCollectionSchema),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedSymbol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedUnitOfMeasure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'IntervalCollectionResponse', additionalProperties: false },
)

export type IntervalCollectionResponse = Static<typeof IntervalCollectionResponseSchema>

export const RateSchema = Type.Object(
  {
    symbol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'Rate', additionalProperties: false },
)

export type Rate = Static<typeof RateSchema>

export const RateResponseSchema = Type.Object(
  {
    data: Type.Optional(RateSchema),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedSymbol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedUnitOfMeasure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'RateResponse', additionalProperties: false },
)

export type RateResponse = Static<typeof RateResponseSchema>

export const SummarySchema = Type.Object(
  {
    ask: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    baseCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bid: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fiftyTwoWeekHigh: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fiftyTwoWeekLow: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fiftyTwoWeekPercentChange: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fourWeekPercentChange: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    high: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    low: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    oneDayChange: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    oneDayPercentChange: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    oneDayValue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    open: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    symbol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeStamp: Type.Optional(Type.String({ format: 'date-time' })),
    twelveWeekPercentChange: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    yearToDatePercentChange: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'Summary', additionalProperties: false },
)

export type Summary = Static<typeof SummarySchema>

export const SummaryResponseSchema = Type.Object(
  {
    data: Type.Optional(SummarySchema),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedSymbol: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requestedUnitOfMeasure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'SummaryResponse', additionalProperties: false },
)

export type SummaryResponse = Static<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}
