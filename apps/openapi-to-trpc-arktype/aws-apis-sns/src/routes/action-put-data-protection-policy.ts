import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPutDataProtectionPolicyRouter = t.router({
  getActionPutDataProtectionPolicy: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        DataProtectionPolicy: 'string',
        Action: "'PutDataProtectionPolicy'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDataProtectionPolicy: t.procedure
    .input(type({ Action: "'PutDataProtectionPolicy'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
