import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSubnetRouter = t.router({
  getActionDeleteSubnet: t.procedure
    .input(
      type({
        SubnetId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteSubnet'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnet: t.procedure
    .input(type({ Action: "'DeleteSubnet'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
