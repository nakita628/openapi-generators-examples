import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVpcTenancyRouter = t.router({
  getActionModifyVpcTenancy: t.procedure
    .input(
      type({
        VpcId: 'string',
        InstanceTenancy: "'default'",
        'DryRun?': 'boolean',
        Action: "'ModifyVpcTenancy'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcTenancy: t.procedure
    .input(type({ Action: "'ModifyVpcTenancy'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
