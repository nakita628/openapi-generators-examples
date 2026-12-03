import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateQualificationFromWorkerRequestSchema,
  DisassociateQualificationFromWorkerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker: t.procedure
      .input(DisassociateQualificationFromWorkerRequestSchema)
      .output(DisassociateQualificationFromWorkerResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
