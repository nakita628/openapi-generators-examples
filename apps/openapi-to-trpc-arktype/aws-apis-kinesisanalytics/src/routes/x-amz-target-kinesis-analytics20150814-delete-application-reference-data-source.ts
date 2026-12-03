import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSource: t.procedure
      .input(DeleteApplicationReferenceDataSourceRequestSchema)
      .output(DeleteApplicationReferenceDataSourceResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
