import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetQueueAttributesRouter = t.router({
  postActionGetQueueAttributes: t.procedure
    .input(type({ Action: "'GetQueueAttributes'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
