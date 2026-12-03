import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRelationalDatabaseRequestSchema,
  DeleteRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128DeleteRelationalDatabase: t.procedure
    .input(DeleteRelationalDatabaseRequestSchema)
    .output(DeleteRelationalDatabaseResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
