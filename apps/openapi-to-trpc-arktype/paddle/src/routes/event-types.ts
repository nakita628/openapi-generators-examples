import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventTypeSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const eventTypesRouter = t.router({
  getEventTypes: t.procedure
    .output(type({ data: type(EventTypeSchema).array(), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
