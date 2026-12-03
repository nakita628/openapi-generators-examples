import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDetachNetworkInterfaceRouter = t.router({
  getActionDetachNetworkInterface: t.procedure
    .input(
      type({
        AttachmentId: 'string',
        'DryRun?': 'boolean',
        'Force?': 'boolean',
        Action: "'DetachNetworkInterface'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachNetworkInterface: t.procedure
    .input(type({ Action: "'DetachNetworkInterface'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
