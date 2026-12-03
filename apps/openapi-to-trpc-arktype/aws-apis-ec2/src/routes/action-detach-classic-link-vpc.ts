import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDetachClassicLinkVpcRouter = t.router({
  getActionDetachClassicLinkVpc: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceId: 'string',
        VpcId: 'string',
        Action: "'DetachClassicLinkVpc'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachClassicLinkVpc: t.procedure
    .input(type({ Action: "'DetachClassicLinkVpc'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
