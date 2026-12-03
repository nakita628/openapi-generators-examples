import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VenueSchema } from '../components'

const t = initTRPC.create()

export const venuesRouter = t.router({
  getVenues: t.procedure.output(type(VenueSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
