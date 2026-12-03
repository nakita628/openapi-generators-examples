import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseRequestSchema,
  GetRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabase: t.procedure
    .input(GetRelationalDatabaseRequestSchema)
    .output(GetRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
