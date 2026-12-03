import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRestoreImageFromRecycleBinRouter = t.router({
  getActionRestoreImageFromRecycleBin: t.procedure
    .input(
      type({
        ImageId: 'string',
        'DryRun?': 'boolean',
        Action: "'RestoreImageFromRecycleBin'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreImageFromRecycleBin: t.procedure
    .input(type({ Action: "'RestoreImageFromRecycleBin'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
