import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
