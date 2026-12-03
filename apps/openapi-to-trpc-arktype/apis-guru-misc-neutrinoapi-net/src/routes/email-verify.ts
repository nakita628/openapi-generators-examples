import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmailVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const emailVerifyRouter = t.router({
  getEmailVerify: t.procedure
    .input(type({ email: 'string', 'fix-typos?': 'boolean' }))
    .output(EmailVerifyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
