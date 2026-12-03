import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePresignedDomainUrlRequestSchema,
  CreatePresignedDomainUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreatePresignedDomainUrlRouter = t.router({
  postXAmzTargetSageMakerCreatePresignedDomainUrl: t.procedure
    .input(CreatePresignedDomainUrlRequestSchema)
    .output(CreatePresignedDomainUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
