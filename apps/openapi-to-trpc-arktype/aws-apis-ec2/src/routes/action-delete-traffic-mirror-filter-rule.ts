import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorFilterRuleRouter = t.router({
  getActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      type({
        TrafficMirrorFilterRuleId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTrafficMirrorFilterRule'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(type({ Action: "'DeleteTrafficMirrorFilterRule'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
