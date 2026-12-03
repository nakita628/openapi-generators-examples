import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGlobalTableInputSchema, CreateGlobalTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810CreateGlobalTableRouter = t.router({
  postXAmzTargetDynamoDB20120810CreateGlobalTable: t.procedure
    .input(CreateGlobalTableInputSchema)
    .output(CreateGlobalTableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
