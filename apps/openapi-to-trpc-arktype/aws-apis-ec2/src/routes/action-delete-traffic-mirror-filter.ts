import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorFilterRouter = t.router({
  getActionDeleteTrafficMirrorFilter: t.procedure
    .input(
      type({
        TrafficMirrorFilterId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteTrafficMirrorFilter'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorFilter: t.procedure
    .input(type({ Action: "'DeleteTrafficMirrorFilter'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
