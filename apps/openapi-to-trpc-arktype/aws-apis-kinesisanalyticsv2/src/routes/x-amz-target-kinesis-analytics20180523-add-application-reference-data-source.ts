import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationReferenceDataSourceRequestSchema,
  AddApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSource: t.procedure
    .input(AddApplicationReferenceDataSourceRequestSchema)
    .output(AddApplicationReferenceDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
