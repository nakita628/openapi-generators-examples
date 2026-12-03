import { initTRPC, TRPCError } from '@trpc/server'
import { PutItemInputSchema, PutItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810PutItemRouter = t.router({
  postXAmzTargetDynamoDB20120810PutItem: t.procedure
    .input(PutItemInputSchema)
    .output(PutItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
