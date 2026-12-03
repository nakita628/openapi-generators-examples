import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const _20140605Router = t.router({
  post20140605EventsXAmzClientContext: t.procedure
    .input(type({ events: type(EventSchema).array().describe('An array of Event JSON objects') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
