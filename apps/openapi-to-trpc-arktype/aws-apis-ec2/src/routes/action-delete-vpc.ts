import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVpcRouter = t.router({
  getActionDeleteVpc: t.procedure
    .input(
      type({
        VpcId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteVpc'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpc: t.procedure
    .input(type({ Action: "'DeleteVpc'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
