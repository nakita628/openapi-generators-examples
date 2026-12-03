import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDetachVolumeRouter = t.router({
  getActionDetachVolume: t.procedure
    .input(
      type({
        'Device?': 'string',
        'Force?': 'boolean',
        'InstanceId?': 'string',
        VolumeId: 'string',
        'DryRun?': 'boolean',
        Action: "'DetachVolume'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVolume: t.procedure
    .input(type({ Action: "'DetachVolume'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
