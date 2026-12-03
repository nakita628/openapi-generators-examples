import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmailValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const emailValidateRouter = t.router({
  getEmailValidate: t.procedure
    .input(type({ email: 'string', 'fix-typos?': 'boolean' }))
    .output(EmailValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
