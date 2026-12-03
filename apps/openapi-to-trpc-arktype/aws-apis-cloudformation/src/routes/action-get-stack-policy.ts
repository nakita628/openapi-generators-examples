import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetStackPolicyRouter = t.router({
  getActionGetStackPolicy: t.procedure
    .input(type({ StackName: 'string', Action: "'GetStackPolicy'", Version: "'2010-05-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetStackPolicy: t.procedure
    .input(type({ Action: "'GetStackPolicy'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
