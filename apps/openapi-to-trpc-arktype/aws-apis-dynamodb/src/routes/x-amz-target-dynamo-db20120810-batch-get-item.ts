import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetItemOutputSchema, ReturnConsumedCapacitySchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810BatchGetItemRouter = t.router({
  postXAmzTargetDynamoDB20120810BatchGetItem: t.procedure
    .input(
      type({ 'RequestItems?': 'string', 'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema }),
    )
    .output(BatchGetItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
