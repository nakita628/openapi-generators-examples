import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseMetricDataRequestSchema,
  GetRelationalDatabaseMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseMetricData: t.procedure
    .input(GetRelationalDatabaseMetricDataRequestSchema)
    .output(GetRelationalDatabaseMetricDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
