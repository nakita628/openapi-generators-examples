import { t } from 'elysia'

export const IntervalSchema = t.Object(
  {
    change: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    changePercent: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    end: t.Optional(t.Date()),
    high: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    last: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    low: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    open: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    start: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const IntervalCollectionSchema = t.Object(
  {
    baseCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    intervals: t.Optional(t.Union([t.Array(IntervalSchema), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    symbol: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IntervalCollectionResponseSchema = t.Object(
  {
    data: t.Optional(IntervalCollectionSchema),
    error: t.Optional(t.Union([t.String(), t.Null()])),
    requestedCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    requestedSymbol: t.Optional(t.Union([t.String(), t.Null()])),
    requestedUnitOfMeasure: t.Optional(t.Union([t.String(), t.Null()])),
    success: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const RateSchema = t.Object(
  {
    symbol: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    value: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const RateResponseSchema = t.Object(
  {
    data: t.Optional(RateSchema),
    error: t.Optional(t.Union([t.String(), t.Null()])),
    requestedCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    requestedSymbol: t.Optional(t.Union([t.String(), t.Null()])),
    requestedUnitOfMeasure: t.Optional(t.Union([t.String(), t.Null()])),
    success: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const SummarySchema = t.Object(
  {
    ask: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    baseCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    bid: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    fiftyTwoWeekHigh: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    fiftyTwoWeekLow: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    fiftyTwoWeekPercentChange: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    fourWeekPercentChange: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    high: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    last: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    low: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    oneDayChange: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    oneDayPercentChange: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    oneDayValue: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    open: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    symbol: t.Optional(t.Union([t.String(), t.Null()])),
    timeStamp: t.Optional(t.Date()),
    twelveWeekPercentChange: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    yearToDatePercentChange: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const SummaryResponseSchema = t.Object(
  {
    data: t.Optional(SummarySchema),
    error: t.Optional(t.Union([t.String(), t.Null()])),
    requestedCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    requestedSymbol: t.Optional(t.Union([t.String(), t.Null()])),
    requestedUnitOfMeasure: t.Optional(t.Union([t.String(), t.Null()])),
    success: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)
