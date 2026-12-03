import { initTRPC, TRPCError } from '@trpc/server'
import { ImportTableInputSchema, ImportTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ImportTableRouter = t.router({
  postXAmzTargetDynamoDB20120810ImportTable: t.procedure
    .input(ImportTableInputSchema)
    .output(ImportTableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
