import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }))
    .output(
      type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
