import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePayerResponsibilityRouter = t.router({
  getActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ServiceId: 'string',
        PayerResponsibility: "'ServiceOwner'",
        Action: "'ModifyVpcEndpointServicePayerResponsibility'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      type({ Action: "'ModifyVpcEndpointServicePayerResponsibility'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
