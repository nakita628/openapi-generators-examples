import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSourceControlFromJobRequestSchema,
  UpdateSourceControlFromJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateSourceControlFromJobRouter = t.router({
  postXAmzTargetAWSGlueUpdateSourceControlFromJob: t.procedure
    .input(UpdateSourceControlFromJobRequestSchema)
    .output(UpdateSourceControlFromJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
