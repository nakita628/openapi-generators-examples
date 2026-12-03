import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStopStackSetOperationRouter = t.router({
  getActionStopStackSetOperation: t.procedure
    .input(
      type({
        StackSetName: 'string',
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'StopStackSetOperation'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopStackSetOperation: t.procedure
    .input(type({ Action: "'StopStackSetOperation'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
