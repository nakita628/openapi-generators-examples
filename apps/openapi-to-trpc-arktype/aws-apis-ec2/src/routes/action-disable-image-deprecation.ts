import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableImageDeprecationRouter = t.router({
  getActionDisableImageDeprecation: t.procedure
    .input(
      type({
        ImageId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisableImageDeprecation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableImageDeprecation: t.procedure
    .input(type({ Action: "'DisableImageDeprecation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
