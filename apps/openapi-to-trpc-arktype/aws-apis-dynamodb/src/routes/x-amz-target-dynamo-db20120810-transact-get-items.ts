import { initTRPC, TRPCError } from '@trpc/server'
import { TransactGetItemsInputSchema, TransactGetItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810TransactGetItemsRouter = t.router({
  postXAmzTargetDynamoDB20120810TransactGetItems: t.procedure
    .input(TransactGetItemsInputSchema)
    .output(TransactGetItemsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
