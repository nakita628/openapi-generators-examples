import { Schema } from 'effect'

export const IntervalSchema = Schema.StructWithRest(
  Schema.Struct({
    change: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    changePercent: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    high: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    last: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    low: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    open: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['change', 'changePercent', 'end', 'high', 'last', 'low', 'open', 'start'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Interval' })

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const IntervalCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    baseCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    intervals: Schema.optionalKey(Schema.NullOr(Schema.Array(IntervalSchema))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    symbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['baseCurrency', 'intervals', 'name', 'symbol'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IntervalCollection' })

export type IntervalCollection = Schema.Schema.Type<typeof IntervalCollectionSchema>

export const IntervalCollectionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(IntervalCollectionSchema),
    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedSymbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedUnitOfMeasure: Schema.optionalKey(Schema.NullOr(Schema.String)),
    success: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'data',
          'error',
          'requestedCurrency',
          'requestedSymbol',
          'requestedUnitOfMeasure',
          'success',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IntervalCollectionResponse' })

export type IntervalCollectionResponse = Schema.Schema.Type<typeof IntervalCollectionResponseSchema>

export const RateSchema = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    value: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['symbol', 'timestamp', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Rate' })

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const RateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(RateSchema),
    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedSymbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedUnitOfMeasure: Schema.optionalKey(Schema.NullOr(Schema.String)),
    success: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'data',
          'error',
          'requestedCurrency',
          'requestedSymbol',
          'requestedUnitOfMeasure',
          'success',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RateResponse' })

export type RateResponse = Schema.Schema.Type<typeof RateResponseSchema>

export const SummarySchema = Schema.StructWithRest(
  Schema.Struct({
    ask: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    baseCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bid: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    fiftyTwoWeekHigh: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    fiftyTwoWeekLow: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    fiftyTwoWeekPercentChange: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    fourWeekPercentChange: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    high: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    last: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    low: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    oneDayChange: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    oneDayPercentChange: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    oneDayValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    open: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    symbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeStamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    twelveWeekPercentChange: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    yearToDatePercentChange: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ask',
          'baseCurrency',
          'bid',
          'fiftyTwoWeekHigh',
          'fiftyTwoWeekLow',
          'fiftyTwoWeekPercentChange',
          'fourWeekPercentChange',
          'high',
          'last',
          'low',
          'oneDayChange',
          'oneDayPercentChange',
          'oneDayValue',
          'open',
          'symbol',
          'timeStamp',
          'twelveWeekPercentChange',
          'yearToDatePercentChange',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Summary' })

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const SummaryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(SummarySchema),
    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedSymbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requestedUnitOfMeasure: Schema.optionalKey(Schema.NullOr(Schema.String)),
    success: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'data',
          'error',
          'requestedCurrency',
          'requestedSymbol',
          'requestedUnitOfMeasure',
          'success',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SummaryResponse' })

export type SummaryResponse = Schema.Schema.Type<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}
