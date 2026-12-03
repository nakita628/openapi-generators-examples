import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VenueSchema } from '../components'

const t = initTRPC.create()

export const venuesRouter = t.router({
  getVenues: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(VenueSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
