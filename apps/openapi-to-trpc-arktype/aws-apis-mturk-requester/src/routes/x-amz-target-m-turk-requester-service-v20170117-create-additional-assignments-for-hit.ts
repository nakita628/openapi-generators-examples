import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAdditionalAssignmentsForHITRequestSchema,
  CreateAdditionalAssignmentsForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHIT: t.procedure
      .input(CreateAdditionalAssignmentsForHITRequestSchema)
      .output(CreateAdditionalAssignmentsForHITResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
