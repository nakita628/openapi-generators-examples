import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportCountryAll: t.procedure
    .input(
      type({
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(
      type(
        type({
          'country?': 'string',
          'date?': 'string',
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'province?': type(
            type({
              'active?': 'number.integer',
              'confirmed?': 'number.integer',
              'deaths?': 'number.integer',
              'recovered?': 'number.integer',
            }),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryCode: t.procedure
    .input(
      type({
        code: 'string',
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(
      type(
        type({
          'country?': 'string',
          'date?': 'string',
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'province?': type(
            type({
              'active?': 'number.integer',
              'confirmed?': 'number.integer',
              'deaths?': 'number.integer',
              'recovered?': 'number.integer',
            }),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryName: t.procedure
    .input(
      type({
        name: 'string',
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(
      type(
        type({
          'country?': 'string',
          'date?': 'string',
          'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'longitude?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'province?': type(
            type({
              'active?': 'number.integer',
              'confirmed?': 'number.integer',
              'deaths?': 'number.integer',
              'recovered?': 'number.integer',
            }),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportTotals: t.procedure
    .input(
      type({
        'date?': 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    )
    .output(
      type(
        type({
          'active?': 'number.integer',
          'confirmed?': 'number.integer',
          'critical?': 'number.integer',
          'date?': 'string',
          'deaths?': 'number.integer',
          'recovered?': 'number.integer',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
