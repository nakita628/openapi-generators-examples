import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePrincipalMappingRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeletePrincipalMapping: t.procedure
    .input(DeletePrincipalMappingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
