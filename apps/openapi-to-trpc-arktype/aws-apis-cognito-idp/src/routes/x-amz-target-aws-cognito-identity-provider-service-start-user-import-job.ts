import { initTRPC, TRPCError } from '@trpc/server'
import { StartUserImportJobRequestSchema, StartUserImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob: t.procedure
    .input(StartUserImportJobRequestSchema)
    .output(StartUserImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
