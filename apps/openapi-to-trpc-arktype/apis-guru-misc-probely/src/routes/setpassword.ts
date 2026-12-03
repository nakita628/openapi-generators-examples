import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmailTokenSchema, PasswordSchema } from '../components'

const t = initTRPC.create()

export const setpasswordRouter = t.router({
  postSetpassword: t.procedure
    .input(
      type({
        confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
          PasswordSchema,
        ),
        password: type(type('unknown').describe('New user password')).and(PasswordSchema),
        token: EmailTokenSchema,
      }),
    )
    .output(type({ 'message?': type('string').describe('Message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
