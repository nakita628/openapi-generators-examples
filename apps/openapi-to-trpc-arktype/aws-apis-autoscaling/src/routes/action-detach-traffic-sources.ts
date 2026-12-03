import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TrafficSourceIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionDetachTrafficSourcesRouter = t.router({
  getActionDetachTrafficSources: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        TrafficSources: type(TrafficSourceIdentifierSchema).array(),
        Action: "'DetachTrafficSources'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachTrafficSources: t.procedure
    .input(type({ Action: "'DetachTrafficSources'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
