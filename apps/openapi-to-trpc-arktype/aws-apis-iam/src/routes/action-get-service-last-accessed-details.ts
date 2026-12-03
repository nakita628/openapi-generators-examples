import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetServiceLastAccessedDetailsRouter = t.router({
  getActionGetServiceLastAccessedDetails: t.procedure
    .input(
      type({
        JobId: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        Action: "'GetServiceLastAccessedDetails'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLastAccessedDetails: t.procedure
    .input(type({ Action: "'GetServiceLastAccessedDetails'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
