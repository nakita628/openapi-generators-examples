import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteStackSetRouter = t.router({
  getActionDeleteStackSet: t.procedure
    .input(
      type({
        StackSetName: 'string',
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'DeleteStackSet'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteStackSet: t.procedure
    .input(type({ Action: "'DeleteStackSet'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
