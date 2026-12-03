import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateDefaultVpcRouter = t.router({
  getActionCreateDefaultVpc: t.procedure
    .input(type({ 'DryRun?': 'boolean', Action: "'CreateDefaultVpc'", Version: "'2016-11-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultVpc: t.procedure
    .input(type({ Action: "'CreateDefaultVpc'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
