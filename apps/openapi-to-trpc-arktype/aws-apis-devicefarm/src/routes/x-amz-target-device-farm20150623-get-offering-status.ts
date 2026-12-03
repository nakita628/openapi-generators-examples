import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetOfferingStatusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetOfferingStatusRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetOfferingStatus: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(GetOfferingStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
