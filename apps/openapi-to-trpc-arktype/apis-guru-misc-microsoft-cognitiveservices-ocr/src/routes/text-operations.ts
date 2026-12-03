import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TextOperationResultSchema } from '../components'

const t = initTRPC.create()

export const textOperationsRouter = t.router({
  getTextOperationsOperationId: t.procedure
    .input(type({ operationId: 'string' }))
    .output(TextOperationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
