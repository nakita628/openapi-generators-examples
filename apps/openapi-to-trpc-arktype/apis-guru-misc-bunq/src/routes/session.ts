import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SessionDeleteSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  deleteSessionItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(SessionDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
