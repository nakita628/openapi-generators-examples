import { initTRPC, TRPCError } from '@trpc/server'
import {
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
} from '../components'

const t = initTRPC.create()

export const discoveryRouter = t.router({
  postDiscoveryExists: t.procedure
    .input(DiscoverableParticipantSchema)
    .output(DiscoveredParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryIdentifiers: t.procedure.output(CountrySpecificationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDiscoveryReceives: t.procedure
    .input(DiscoverableParticipantSchema)
    .output(DiscoveredParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
