import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartRelationalDatabaseRequestSchema,
  StartRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StartRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128StartRelationalDatabase: t.procedure
    .input(StartRelationalDatabaseRequestSchema)
    .output(StartRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
