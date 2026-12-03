import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOfferingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferings: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(ListOfferingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
