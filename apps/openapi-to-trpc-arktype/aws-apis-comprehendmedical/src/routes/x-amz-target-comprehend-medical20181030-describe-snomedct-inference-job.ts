import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSNOMEDCTInferenceJobRequestSchema,
  DescribeSNOMEDCTInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob: t.procedure
    .input(DescribeSNOMEDCTInferenceJobRequestSchema)
    .output(DescribeSNOMEDCTInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
