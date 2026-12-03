import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetDataProtectionPolicyRouter = t.router({
  getActionGetDataProtectionPolicy: t.procedure
    .input(
      type({ ResourceArn: 'string', Action: "'GetDataProtectionPolicy'", Version: "'2010-03-31'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDataProtectionPolicy: t.procedure
    .input(type({ Action: "'GetDataProtectionPolicy'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
