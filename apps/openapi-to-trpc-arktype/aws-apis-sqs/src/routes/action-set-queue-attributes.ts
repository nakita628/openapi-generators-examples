import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetQueueAttributesRouter = t.router({
  postActionSetQueueAttributes: t.procedure
    .input(type({ Action: "'SetQueueAttributes'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
