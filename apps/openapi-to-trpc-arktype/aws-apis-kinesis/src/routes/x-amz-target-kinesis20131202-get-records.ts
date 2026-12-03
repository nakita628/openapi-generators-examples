import { initTRPC, TRPCError } from '@trpc/server'
import { GetRecordsInputSchema, GetRecordsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202GetRecordsRouter = t.router({
  postXAmzTargetKinesis20131202GetRecords: t.procedure
    .input(GetRecordsInputSchema)
    .output(GetRecordsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
