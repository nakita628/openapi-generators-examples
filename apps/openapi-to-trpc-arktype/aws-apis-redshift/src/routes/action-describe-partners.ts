import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribePartnersRouter = t.router({
  getActionDescribePartners: t.procedure
    .input(
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ClusterIdentifier: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'DatabaseName?': type('string')
          .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
        'PartnerName?': type('string')
          .and(/^[a-zA-Z0-9\-_]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: "'DescribePartners'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePartners: t.procedure
    .input(type({ Action: "'DescribePartners'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
