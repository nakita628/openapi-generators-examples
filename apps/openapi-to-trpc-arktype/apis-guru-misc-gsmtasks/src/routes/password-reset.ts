import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PasswordResetSchema } from '../components'

const t = initTRPC.create()

export const passwordResetRouter = t.router({
  postPasswordReset: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", email: 'string.email' }))
    .output(PasswordResetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
