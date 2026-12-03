import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CurrenciesHistory: t.procedure
    .input(
      type({
        pairs: 'string',
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'interval?': 'string',
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(IntervalCollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesHistorySupported: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRate: t.procedure
    .input(type({ pairs: 'string', 'format?': "'json' | 'xml'" }))
    .output(type(RateResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesRateSupported: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummary: t.procedure
    .input(type({ pairs: 'string', 'format?': "'json' | 'xml'" }))
    .output(type(SummaryResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CurrenciesSummarySupported: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkHistory: t.procedure
    .input(
      type({
        metals: 'string',
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'interval?': 'string',
        'historicalfx?': 'boolean',
        'currency?': 'string',
        'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(IntervalCollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSummary: t.procedure
    .input(
      type({
        metals: 'string',
        'currency?': 'string',
        'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(SummaryResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsBenchmarkSupported: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotHistory: t.procedure
    .input(
      type({
        metals: 'string',
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'interval?': 'string',
        'historicalfx?': 'boolean',
        'currency?': 'string',
        'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(IntervalCollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformance: t.procedure
    .input(
      type({
        metals: 'string',
        'currency?': 'string',
        'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(IntervalCollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotPerformanceAnnual: t.procedure
    .input(
      type({
        metals: 'string',
        'currency?': 'string',
        'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
        'format?': "'json' | 'xml'",
        'years?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(IntervalCollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioHistory: t.procedure
    .input(
      type({
        pairs: 'string',
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'interval?': 'string',
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(IntervalCollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotRatioSummary: t.procedure
    .input(type({ pairs: 'string', 'format?': "'json' | 'xml'" }))
    .output(type(SummaryResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSummary: t.procedure
    .input(
      type({
        metals: 'string',
        'currency?': 'string',
        'unitofmeasure?': "'mg' | 'g' | 'kg' | 'gr' | 'oz' | 'toz' | 'ct' | 'dwt'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(type(SummaryResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSpotSupported: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetalsSupportedCurrency: t.procedure
    .input(type({ 'format?': "'json' | 'xml'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
