import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesSeatdetailsAircraftCodeCabinCode: t.procedure
    .input(type({ aircraftCode: 'string', cabinCode: 'string', 'lang?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
