import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmailTokenSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheck: t.procedure
    .input(type({ token: EmailTokenSchema }))
    .output(type({ 'message?': type('string').describe('Message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
