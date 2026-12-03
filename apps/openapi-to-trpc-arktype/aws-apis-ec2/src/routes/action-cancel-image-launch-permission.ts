import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelImageLaunchPermissionRouter = t.router({
  getActionCancelImageLaunchPermission: t.procedure
    .input(
      type({
        ImageId: 'string',
        'DryRun?': 'boolean',
        Action: "'CancelImageLaunchPermission'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelImageLaunchPermission: t.procedure
    .input(type({ Action: "'CancelImageLaunchPermission'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
