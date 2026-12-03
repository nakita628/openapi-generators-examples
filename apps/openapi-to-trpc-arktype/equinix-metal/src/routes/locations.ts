import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetroListSchema, MetroSchema } from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsMetros: t.procedure.output(MetroListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocationsMetrosId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(MetroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
