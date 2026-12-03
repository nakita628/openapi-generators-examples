import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDataSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteDataSource: t.procedure
    .input(DeleteDataSourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
