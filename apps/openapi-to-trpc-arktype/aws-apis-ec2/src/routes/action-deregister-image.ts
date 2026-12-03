import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeregisterImageRouter = t.router({
  getActionDeregisterImage: t.procedure
    .input(
      type({
        ImageId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeregisterImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterImage: t.procedure
    .input(type({ Action: "'DeregisterImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
