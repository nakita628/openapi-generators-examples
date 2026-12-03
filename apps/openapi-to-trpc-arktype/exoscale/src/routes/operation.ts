import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const operationRouter = t.router({
  getOperationId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
