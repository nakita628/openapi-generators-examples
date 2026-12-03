import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventIdsRouter = t.router({
  getEventIds: t.procedure
    .input(type({ ids: 'string' }))
    .output(type(EventResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
