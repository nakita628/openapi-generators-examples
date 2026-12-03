import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PasswordChangeSchema } from '../components'

const t = initTRPC.create()

export const passwordChangeRouter = t.router({
  postPasswordChange: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        new_password1: 'string',
        new_password2: 'string',
        old_password: 'string',
      }),
    )
    .output(PasswordChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
