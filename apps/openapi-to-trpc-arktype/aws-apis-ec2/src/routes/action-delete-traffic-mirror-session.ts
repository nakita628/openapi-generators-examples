import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorSessionRouter = t.router({
  getActionDeleteTrafficMirrorSession: t.procedure
    .input(
      type({
        TrafficMirrorSessionId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTrafficMirrorSession'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorSession: t.procedure
    .input(type({ Action: "'DeleteTrafficMirrorSession'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
