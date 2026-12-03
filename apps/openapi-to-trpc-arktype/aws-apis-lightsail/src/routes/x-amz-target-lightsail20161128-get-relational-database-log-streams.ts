import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseLogStreamsRequestSchema,
  GetRelationalDatabaseLogStreamsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreams: t.procedure
    .input(GetRelationalDatabaseLogStreamsRequestSchema)
    .output(GetRelationalDatabaseLogStreamsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
