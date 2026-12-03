import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PasswordResetConfirmSchema } from '../components'

const t = initTRPC.create()

export const passwordResetConfirmRouter = t.router({
  postPasswordResetConfirm: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        new_password1: 'string',
        new_password2: 'string',
        token: 'string',
        uidb64: 'string',
      }),
    )
    .output(PasswordResetConfirmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
