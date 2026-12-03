import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVolumeRouter = t.router({
  getActionDeleteVolume: t.procedure
    .input(
      type({
        VolumeId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteVolume'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVolume: t.procedure
    .input(type({ Action: "'DeleteVolume'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
