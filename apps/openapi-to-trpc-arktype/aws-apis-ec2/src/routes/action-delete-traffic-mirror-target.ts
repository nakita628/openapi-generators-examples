import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorTargetRouter = t.router({
  getActionDeleteTrafficMirrorTarget: t.procedure
    .input(
      type({
        TrafficMirrorTargetId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTrafficMirrorTarget'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorTarget: t.procedure
    .input(type({ Action: "'DeleteTrafficMirrorTarget'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
