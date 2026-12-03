import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCompatibleImagesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCompatibleImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
