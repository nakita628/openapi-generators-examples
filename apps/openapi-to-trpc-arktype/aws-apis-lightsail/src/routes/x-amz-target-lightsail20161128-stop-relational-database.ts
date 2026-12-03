import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopRelationalDatabaseRequestSchema,
  StopRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StopRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128StopRelationalDatabase: t.procedure
    .input(StopRelationalDatabaseRequestSchema)
    .output(StopRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
