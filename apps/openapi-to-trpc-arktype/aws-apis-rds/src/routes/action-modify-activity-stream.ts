import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyActivityStreamRouter = t.router({
  getActionModifyActivityStream: t.procedure
    .input(
      type({
        'ResourceArn?': 'string',
        'AuditPolicyState?': "'locked' | 'unlocked'",
        Action: "'ModifyActivityStream'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyActivityStream: t.procedure
    .input(type({ Action: "'ModifyActivityStream'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
