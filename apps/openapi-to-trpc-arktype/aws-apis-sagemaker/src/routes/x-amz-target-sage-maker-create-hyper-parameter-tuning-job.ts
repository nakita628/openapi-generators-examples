import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateHyperParameterTuningJobRequestSchema,
  CreateHyperParameterTuningJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerCreateHyperParameterTuningJob: t.procedure
    .input(CreateHyperParameterTuningJobRequestSchema)
    .output(CreateHyperParameterTuningJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
