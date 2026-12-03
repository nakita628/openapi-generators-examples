import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVolumeRouter = t.router({
  getActionModifyVolume: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VolumeId: 'string',
        'Size?': 'number.integer',
        'VolumeType?': "'standard' | 'io1' | 'io2' | 'gp2' | 'sc1' | 'st1' | 'gp3'",
        'Iops?': 'number.integer',
        'Throughput?': 'number.integer',
        'MultiAttachEnabled?': 'boolean',
        Action: "'ModifyVolume'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolume: t.procedure
    .input(type({ Action: "'ModifyVolume'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
