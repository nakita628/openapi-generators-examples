import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransactionalMessageSchema } from '../components'

const t = initTRPC.create()

export const txRouter = t.router({
  postTx: t.procedure
    .input(TransactionalMessageSchema)
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
