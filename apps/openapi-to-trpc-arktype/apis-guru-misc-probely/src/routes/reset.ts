import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsernameSchema } from '../components'

const t = initTRPC.create()

export const resetRouter = t.router({
  postReset: t.procedure
    .input(type({ email: UsernameSchema }))
    .output(type({ 'message?': type('string').describe('Message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
