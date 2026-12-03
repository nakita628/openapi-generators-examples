import { initTRPC, TRPCError } from '@trpc/server'
import { LocationsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeLocationsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeLocations: t.procedure
    .output(LocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
