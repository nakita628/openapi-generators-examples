import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTableInputSchema, UpdateTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateTableRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateTable: t.procedure
    .input(UpdateTableInputSchema)
    .output(UpdateTableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
