import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TrafficSourceIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachTrafficSourcesRouter = t.router({
  getActionAttachTrafficSources: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        TrafficSources: type(TrafficSourceIdentifierSchema).array(),
        Action: "'AttachTrafficSources'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachTrafficSources: t.procedure
    .input(type({ Action: "'AttachTrafficSources'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
