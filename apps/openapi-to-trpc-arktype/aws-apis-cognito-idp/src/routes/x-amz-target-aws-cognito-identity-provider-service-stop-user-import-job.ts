import { initTRPC, TRPCError } from '@trpc/server'
import { StopUserImportJobRequestSchema, StopUserImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob: t.procedure
    .input(StopUserImportJobRequestSchema)
    .output(StopUserImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
