import { initTRPC, TRPCError } from '@trpc/server'
import { GetDatabaseInputSchema, GetDatabaseOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetDatabaseRouter = t.router({
  postXAmzTargetAmazonAthenaGetDatabase: t.procedure
    .input(GetDatabaseInputSchema)
    .output(GetDatabaseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
