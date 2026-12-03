import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseBundlesRequestSchema,
  GetRelationalDatabaseBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseBundles: t.procedure
    .input(GetRelationalDatabaseBundlesRequestSchema)
    .output(GetRelationalDatabaseBundlesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
