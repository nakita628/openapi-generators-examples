import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetServiceLinkedRoleDeletionStatusRouter = t.router({
  getActionGetServiceLinkedRoleDeletionStatus: t.procedure
    .input(
      type({
        DeletionTaskId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        Action: "'GetServiceLinkedRoleDeletionStatus'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLinkedRoleDeletionStatus: t.procedure
    .input(type({ Action: "'GetServiceLinkedRoleDeletionStatus'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
