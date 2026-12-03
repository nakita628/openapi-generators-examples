import { initTRPC, TRPCError } from '@trpc/server'
import { ListUserImportJobsRequestSchema, ListUserImportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobs: t.procedure
    .input(ListUserImportJobsRequestSchema)
    .output(ListUserImportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
