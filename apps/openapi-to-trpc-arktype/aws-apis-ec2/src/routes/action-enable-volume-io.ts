import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableVolumeIORouter = t.router({
  getActionEnableVolumeIO: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VolumeId: 'string',
        Action: "'EnableVolumeIO'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVolumeIO: t.procedure
    .input(type({ Action: "'EnableVolumeIO'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
