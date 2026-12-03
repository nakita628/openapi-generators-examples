import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetQualificationTypeRequestSchema,
  GetQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationType: t.procedure
    .input(GetQualificationTypeRequestSchema)
    .output(GetQualificationTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
