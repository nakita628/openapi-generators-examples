import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAttachVolumeRouter = t.router({
  getActionAttachVolume: t.procedure
    .input(
      type({
        Device: 'string',
        InstanceId: 'string',
        VolumeId: 'string',
        'DryRun?': 'boolean',
        Action: "'AttachVolume'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVolume: t.procedure
    .input(type({ Action: "'AttachVolume'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
