import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IntervalSchema = v.partial(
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
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const IntervalCollectionSchema = v.partial(
  v.strictObject({
    baseCurrency: v.nullable(v.string()),
    intervals: v.nullable(v.array(IntervalSchema)),
    name: v.nullable(v.string()),
    symbol: v.nullable(v.string()),
  }),
)

export type IntervalCollection = v.InferOutput<typeof IntervalCollectionSchema>

export const IntervalCollectionResponseSchema = v.partial(
  v.strictObject({
    data: IntervalCollectionSchema,
    error: v.nullable(v.string()),
    requestedCurrency: v.nullable(v.string()),
    requestedSymbol: v.nullable(v.string()),
    requestedUnitOfMeasure: v.nullable(v.string()),
    success: v.boolean(),
  }),
)

export type IntervalCollectionResponse = v.InferOutput<typeof IntervalCollectionResponseSchema>

export const RateSchema = v.partial(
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
)

export type Rate = v.InferOutput<typeof RateSchema>

export const RateResponseSchema = v.partial(
  v.strictObject({
    data: RateSchema,
    error: v.nullable(v.string()),
    requestedCurrency: v.nullable(v.string()),
    requestedSymbol: v.nullable(v.string()),
    requestedUnitOfMeasure: v.nullable(v.string()),
    success: v.boolean(),
  }),
)

export type RateResponse = v.InferOutput<typeof RateResponseSchema>

export const SummarySchema = v.partial(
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
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const SummaryResponseSchema = v.partial(
  v.strictObject({
    data: SummarySchema,
    error: v.nullable(v.string()),
    requestedCurrency: v.nullable(v.string()),
    requestedSymbol: v.nullable(v.string()),
    requestedUnitOfMeasure: v.nullable(v.string()),
    success: v.boolean(),
  }),
)

export type SummaryResponse = v.InferOutput<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}

export const getApiV1CurrenciesHistoryHandler = defineHandler({
  query: v.object({
    pairs: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    interval: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(IntervalCollectionResponseSchema),
})

export const getApiV1CurrenciesHistorySupportedHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['json', 'xml']) })),
  response: v.array(v.string()),
})

export const getApiV1CurrenciesRateHandler = defineHandler({
  query: v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }),
  response: v.array(RateResponseSchema),
})

export const getApiV1CurrenciesRateSupportedHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['json', 'xml']) })),
  response: v.array(v.string()),
})

export const getApiV1CurrenciesSummaryHandler = defineHandler({
  query: v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }),
  response: v.array(SummaryResponseSchema),
})

export const getApiV1CurrenciesSummarySupportedHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['json', 'xml']) })),
  response: v.array(v.string()),
})

export const getApiV1MetalsBenchmarkHistoryHandler = defineHandler({
  query: v.object({
    metals: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    interval: v.optional(v.string()),
    historicalfx: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    currency: v.optional(v.string()),
    unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsBenchmarkSummaryHandler = defineHandler({
  query: v.object({
    metals: v.string(),
    currency: v.optional(v.string()),
    unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(SummaryResponseSchema),
})

export const getApiV1MetalsBenchmarkSupportedHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['json', 'xml']) })),
  response: v.array(v.string()),
})

export const getApiV1MetalsSpotHistoryHandler = defineHandler({
  query: v.object({
    metals: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    interval: v.optional(v.string()),
    historicalfx: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    currency: v.optional(v.string()),
    unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotPerformanceHandler = defineHandler({
  query: v.object({
    metals: v.string(),
    currency: v.optional(v.string()),
    unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotPerformanceAnnualHandler = defineHandler({
  query: v.object({
    metals: v.string(),
    currency: v.optional(v.string()),
    unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
    format: v.optional(v.picklist(['json', 'xml'])),
    years: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: v.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotRatioHistoryHandler = defineHandler({
  query: v.object({
    pairs: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    interval: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(IntervalCollectionResponseSchema),
})

export const getApiV1MetalsSpotRatioSummaryHandler = defineHandler({
  query: v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }),
  response: v.array(SummaryResponseSchema),
})

export const getApiV1MetalsSpotSummaryHandler = defineHandler({
  query: v.object({
    metals: v.string(),
    currency: v.optional(v.string()),
    unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
    format: v.optional(v.picklist(['json', 'xml'])),
  }),
  response: v.array(SummaryResponseSchema),
})

export const getApiV1MetalsSpotSupportedHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['json', 'xml']) })),
  response: v.array(v.string()),
})

export const getApiV1MetalsSupportedCurrencyHandler = defineHandler({
  query: v.partial(v.object({ format: v.picklist(['json', 'xml']) })),
  response: v.array(v.string()),
})
