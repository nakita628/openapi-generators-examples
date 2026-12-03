import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RegistrationAccountSchema,
  RegistrationSchema,
  RegistrationUserSchema,
} from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        account: RegistrationAccountSchema,
        token: 'string',
        user: RegistrationUserSchema,
      }),
    )
    .output(RegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
