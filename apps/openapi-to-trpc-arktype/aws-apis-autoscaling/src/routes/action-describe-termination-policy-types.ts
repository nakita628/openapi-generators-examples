import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeTerminationPolicyTypesRouter = t.router({
  getActionDescribeTerminationPolicyTypes: t.procedure
    .input(type({ Action: "'DescribeTerminationPolicyTypes'", Version: "'2011-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTerminationPolicyTypes: t.procedure
    .input(type({ Action: "'DescribeTerminationPolicyTypes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
