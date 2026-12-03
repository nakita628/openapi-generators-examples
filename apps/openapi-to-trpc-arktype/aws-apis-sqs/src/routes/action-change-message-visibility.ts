import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionChangeMessageVisibilityRouter = t.router({
  postActionChangeMessageVisibility: t.procedure
    .input(type({ Action: "'ChangeMessageVisibility'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
