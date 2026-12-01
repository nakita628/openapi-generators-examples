import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CallbackRequestSchema } from '../components'

const t = initTRPC.create()

export const callbackRouter = t.router({
  postCallback: t.procedure
    .input(CallbackRequestSchema)
    .output(type('string').describe('dummy response'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
