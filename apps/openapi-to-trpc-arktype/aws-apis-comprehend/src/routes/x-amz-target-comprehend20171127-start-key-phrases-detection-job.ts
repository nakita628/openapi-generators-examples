import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartKeyPhrasesDetectionJobRequestSchema,
  StartKeyPhrasesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartKeyPhrasesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJob: t.procedure
    .input(StartKeyPhrasesDetectionJobRequestSchema)
    .output(StartKeyPhrasesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
