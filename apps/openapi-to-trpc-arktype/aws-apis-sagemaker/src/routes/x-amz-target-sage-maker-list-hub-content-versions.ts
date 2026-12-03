import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListHubContentVersionsRequestSchema,
  ListHubContentVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHubContentVersionsRouter = t.router({
  postXAmzTargetSageMakerListHubContentVersions: t.procedure
    .input(ListHubContentVersionsRequestSchema)
    .output(ListHubContentVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
