import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationReferenceDataSourceRequestSchema,
  AddApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSource: t.procedure
    .input(AddApplicationReferenceDataSourceRequestSchema)
    .output(AddApplicationReferenceDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
