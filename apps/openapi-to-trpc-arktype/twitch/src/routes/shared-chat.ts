import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSharedChatSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const sharedChatRouter = t.router({
  getSharedChatSession: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetSharedChatSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
