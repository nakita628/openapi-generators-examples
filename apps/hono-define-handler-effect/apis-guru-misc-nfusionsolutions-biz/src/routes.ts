import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['change', 'changePercent', 'end', 'high', 'last', 'low', 'open', 'start'].includes(key),
    ),
  ),
)

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const IntervalCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    baseCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    intervals: Schema.optionalKey(Schema.NullOr(Schema.Array(IntervalSchema))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    symbol: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['baseCurrency', 'intervals', 'name', 'symbol'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['symbol', 'timestamp', 'value'].includes(key)),
  ),
)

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
).check(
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
).check(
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
).check(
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

export type SummaryResponse = Schema.Schema.Type<typeof SummaryResponseSchema>

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}

export const getApiV1CurrenciesHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pairs: Schema.String,
      start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      interval: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)),
})

export const getApiV1CurrenciesHistorySupportedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1CurrenciesRateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pairs: Schema.String,
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RateResponseSchema)),
})

export const getApiV1CurrenciesRateSupportedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1CurrenciesSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pairs: Schema.String,
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)),
})

export const getApiV1CurrenciesSummarySupportedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1MetalsBenchmarkHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metals: Schema.String,
      start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      interval: Schema.optionalKey(Schema.String),
      historicalfx: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      currency: Schema.optionalKey(Schema.String),
      unitofmeasure: Schema.optionalKey(
        Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)),
})

export const getApiV1MetalsBenchmarkSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metals: Schema.String,
      currency: Schema.optionalKey(Schema.String),
      unitofmeasure: Schema.optionalKey(
        Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)),
})

export const getApiV1MetalsBenchmarkSupportedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1MetalsSpotHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metals: Schema.String,
      start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      interval: Schema.optionalKey(Schema.String),
      historicalfx: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      currency: Schema.optionalKey(Schema.String),
      unitofmeasure: Schema.optionalKey(
        Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)),
})

export const getApiV1MetalsSpotPerformanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metals: Schema.String,
      currency: Schema.optionalKey(Schema.String),
      unitofmeasure: Schema.optionalKey(
        Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)),
})

export const getApiV1MetalsSpotPerformanceAnnualHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metals: Schema.String,
      currency: Schema.optionalKey(Schema.String),
      unitofmeasure: Schema.optionalKey(
        Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
      years: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)),
})

export const getApiV1MetalsSpotRatioHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pairs: Schema.String,
      start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      interval: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntervalCollectionResponseSchema)),
})

export const getApiV1MetalsSpotRatioSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pairs: Schema.String,
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)),
})

export const getApiV1MetalsSpotSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metals: Schema.String,
      currency: Schema.optionalKey(Schema.String),
      unitofmeasure: Schema.optionalKey(
        Schema.Literals(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt']),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SummaryResponseSchema)),
})

export const getApiV1MetalsSpotSupportedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1MetalsSupportedCurrencyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xml'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})
