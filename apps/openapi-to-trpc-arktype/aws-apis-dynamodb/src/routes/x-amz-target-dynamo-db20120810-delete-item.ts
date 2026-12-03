import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteItemInputSchema, DeleteItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DeleteItemRouter = t.router({
  postXAmzTargetDynamoDB20120810DeleteItem: t.procedure
    .input(DeleteItemInputSchema)
    .output(DeleteItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
