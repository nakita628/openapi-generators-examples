import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRelationalDatabaseRequestSchema,
  CreateRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128CreateRelationalDatabase: t.procedure
    .input(CreateRelationalDatabaseRequestSchema)
    .output(CreateRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
