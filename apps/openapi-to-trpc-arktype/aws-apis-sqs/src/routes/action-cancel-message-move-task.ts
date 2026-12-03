import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelMessageMoveTaskRouter = t.router({
  getActionCancelMessageMoveTask: t.procedure
    .input(
      type({ TaskHandle: 'string', Action: "'CancelMessageMoveTask'", Version: "'2012-11-05'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelMessageMoveTask: t.procedure
    .input(type({ Action: "'CancelMessageMoveTask'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
