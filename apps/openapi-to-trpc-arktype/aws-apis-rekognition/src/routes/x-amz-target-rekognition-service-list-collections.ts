import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCollectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListCollectionsRouter = t.router({
  postXAmzTargetRekognitionServiceListCollections: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCollectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
