import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OkSchema } from '../components'

const t = initTRPC.create()

export const inboxRouter = t.router({
  postInboxUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
