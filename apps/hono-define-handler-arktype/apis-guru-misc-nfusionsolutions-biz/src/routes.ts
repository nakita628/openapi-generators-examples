import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IntervalSchema = type({
  'change?': 'number | null',
  'changePercent?': 'number | null',
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'high?': 'number | null',
  'last?': 'number | null',
  'low?': 'number | null',
  'open?': 'number | null',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Interval = typeof IntervalSchema.infer

export const IntervalCollectionSchema = type({
  'baseCurrency?': 'string | null',
  'intervals?': type(type(IntervalSchema).array()).or('null'),
  'name?': 'string | null',
  'symbol?': 'string | null',
  '+': 'reject',
})

export type IntervalCollection = typeof IntervalCollectionSchema.infer

export const IntervalCollectionResponseSchema = type({
  'data?': IntervalCollectionSchema,
  'error?': 'string | null',
  'requestedCurrency?': 'string | null',
  'requestedSymbol?': 'string | null',
  'requestedUnitOfMeasure?': 'string | null',
  'success?': 'boolean',
  '+': 'reject',
})

export type IntervalCollectionResponse = typeof IntervalCollectionResponseSchema.infer

export const RateSchema = type({
  'symbol?': 'string | null',
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'value?': 'number | null',
  '+': 'reject',
})

export type Rate = typeof RateSchema.infer

export const RateResponseSchema = type({
  'data?': RateSchema,
  'error?': 'string | null',
  'requestedCurrency?': 'string | null',
  'requestedSymbol?': 'string | null',
  'requestedUnitOfMeasure?': 'string | null',
  'success?': 'boolean',
  '+': 'reject',
})

export type RateResponse = typeof RateResponseSchema.infer

export const SummarySchema = type({
  'ask?': 'number | null',
  'baseCurrency?': 'string | null',
  'bid?': 'number | null',
  'fiftyTwoWeekHigh?': 'number | null',
  'fiftyTwoWeekLow?': 'number | null',
  'fiftyTwoWeekPercentChange?': 'number | null',
  'fourWeekPercentChange?': 'number | null',
  'high?': 'number | null',
  'last?': 'number | null',
  'low?': 'number | null',
  'oneDayChange?': 'number | null',
  'oneDayPercentChange?': 'number | null',
  'oneDayValue?': 'number | null',
  'open?': 'number | null',
  'symbol?': 'string | null',
  'timeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'twelveWeekPercentChange?': 'number | null',
  'yearToDatePercentChange?': 'number | null',
  '+': 'reject',
})

export type Summary = typeof SummarySchema.infer

export const SummaryResponseSchema = type({
  'data?': SummarySchema,
  'error?': 'string | null',
  'requestedCurrency?': 'string | null',
  'requestedSymbol?': 'string | null',
  'requestedUnitOfMeasure?': 'string | null',
  'success?': 'boolean',
  '+': 'reject',
})

export type SummaryResponse = typeof SummaryResponseSchema.infer

export const TokenSecurityScheme = {
  description: 'authorization token',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}

export const getApiV1CurrenciesHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      pairs: 'string',
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'interval?': 'string',
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(IntervalCollectionResponseSchema).array()['~standard'] },
})

export const getApiV1CurrenciesHistorySupportedHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1CurrenciesRateHandler = defineHandler({
  query: { '~standard': type({ pairs: 'string', 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type(RateResponseSchema).array()['~standard'] },
})

export const getApiV1CurrenciesRateSupportedHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1CurrenciesSummaryHandler = defineHandler({
  query: { '~standard': type({ pairs: 'string', 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type(SummaryResponseSchema).array()['~standard'] },
})

export const getApiV1CurrenciesSummarySupportedHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1MetalsBenchmarkHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      metals: 'string',
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'interval?': 'string',
      'historicalfx?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currency?': 'string',
      'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(IntervalCollectionResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsBenchmarkSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      metals: 'string',
      'currency?': 'string',
      'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(SummaryResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsBenchmarkSupportedHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1MetalsSpotHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      metals: 'string',
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'interval?': 'string',
      'historicalfx?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currency?': 'string',
      'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(IntervalCollectionResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsSpotPerformanceHandler = defineHandler({
  query: {
    '~standard': type({
      metals: 'string',
      'currency?': 'string',
      'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(IntervalCollectionResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsSpotPerformanceAnnualHandler = defineHandler({
  query: {
    '~standard': type({
      metals: 'string',
      'currency?': 'string',
      'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
      'format?': "'json' | 'xml'",
      'years?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IntervalCollectionResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsSpotRatioHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      pairs: 'string',
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'interval?': 'string',
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(IntervalCollectionResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsSpotRatioSummaryHandler = defineHandler({
  query: { '~standard': type({ pairs: 'string', 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type(SummaryResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsSpotSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      metals: 'string',
      'currency?': 'string',
      'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: { '~standard': type(SummaryResponseSchema).array()['~standard'] },
})

export const getApiV1MetalsSpotSupportedHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1MetalsSupportedCurrencyHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})
