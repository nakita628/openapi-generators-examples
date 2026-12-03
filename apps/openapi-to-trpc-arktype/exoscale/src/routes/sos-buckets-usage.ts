import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SosBucketUsageSchema } from '../components'

const t = initTRPC.create()

export const sosBucketsUsageRouter = t.router({
  getSosBucketsUsage: t.procedure
    .output(type({ 'sos-buckets-usage?': type(SosBucketUsageSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
