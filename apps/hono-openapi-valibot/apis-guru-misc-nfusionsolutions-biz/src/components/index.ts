import * as v from 'valibot'

export const IntervalSchema = v.pipe(
  v.partial(
    v.strictObject({
      change: v.nullable(v.number()),
      changePercent: v.nullable(v.number()),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      high: v.nullable(v.number()),
      last: v.nullable(v.number()),
      low: v.nullable(v.number()),
      open: v.nullable(v.number()),
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Interval' }),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const IntervalCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      baseCurrency: v.nullable(v.string()),
      intervals: v.nullable(v.array(IntervalSchema)),
      name: v.nullable(v.string()),
      symbol: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'IntervalCollection' }),
)

export type IntervalCollection = v.InferOutput<typeof IntervalCollectionSchema>

export const IntervalCollectionResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      data: IntervalCollectionSchema,
      error: v.nullable(v.string()),
      requestedCurrency: v.nullable(v.string()),
      requestedSymbol: v.nullable(v.string()),
      requestedUnitOfMeasure: v.nullable(v.string()),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'IntervalCollectionResponse' }),
)

export type IntervalCollectionResponse = v.InferOutput<typeof IntervalCollectionResponseSchema>

export const RateSchema = v.pipe(
  v.partial(
    v.strictObject({
      symbol: v.nullable(v.string()),
      timestamp: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      value: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'Rate' }),
)

export type Rate = v.InferOutput<typeof RateSchema>

export const RateResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      data: RateSchema,
      error: v.nullable(v.string()),
      requestedCurrency: v.nullable(v.string()),
      requestedSymbol: v.nullable(v.string()),
      requestedUnitOfMeasure: v.nullable(v.string()),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'RateResponse' }),
)

export type RateResponse = v.InferOutput<typeof RateResponseSchema>

export const SummarySchema = v.pipe(
  v.partial(
    v.strictObject({
      ask: v.nullable(v.number()),
      baseCurrency: v.nullable(v.string()),
      bid: v.nullable(v.number()),
      fiftyTwoWeekHigh: v.nullable(v.number()),
      fiftyTwoWeekLow: v.nullable(v.number()),
      fiftyTwoWeekPercentChange: v.nullable(v.number()),
      fourWeekPercentChange: v.nullable(v.number()),
      high: v.nullable(v.number()),
      last: v.nullable(v.number()),
      low: v.nullable(v.number()),
      oneDayChange: v.nullable(v.number()),
      oneDayPercentChange: v.nullable(v.number()),
      oneDayValue: v.nullable(v.number()),
      open: v.nullable(v.number()),
      symbol: v.nullable(v.string()),
      timeStamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      twelveWeekPercentChange: v.nullable(v.number()),
      yearToDatePercentChange: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'Summary' }),
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const SummaryResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      data: SummarySchema,
      error: v.nullable(v.string()),
      requestedCurrency: v.nullable(v.string()),
      requestedSymbol: v.nullable(v.string()),
      requestedUnitOfMeasure: v.nullable(v.string()),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'SummaryResponse' }),
)

export type SummaryResponse = v.InferOutput<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}
