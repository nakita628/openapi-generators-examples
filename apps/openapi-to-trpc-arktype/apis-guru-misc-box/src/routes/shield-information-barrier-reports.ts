import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierReportsRouter = t.router({
  getShieldInformationBarrierReports: t.procedure
    .input(
      type({
        shield_information_barrier_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(
      type({
        'entries?': type(ShieldInformationBarrierReportSchema)
          .array()
          .describe('A list of shield barrier reports.'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
          ),
        'next_marker?': type('string').describe(
          'The marker for the start of the next page of results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierReports: t.procedure
    .input(ShieldInformationBarrierReferenceSchema)
    .output(ShieldInformationBarrierReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierReportsShieldInformationBarrierReportId: t.procedure
    .input(type({ shield_information_barrier_report_id: 'string' }))
    .output(ShieldInformationBarrierReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
