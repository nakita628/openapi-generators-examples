import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const forgotUsernameRouter = t.router({
  putForgotUsername: t.procedure
    .input(
      type({
        'country?': type('string').describe(
          'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
        ),
        'email?': type('string').describe(
          'Your email. This is required if phone_number is not present.',
        ),
        'phone_number?': type('number').describe(
          'Your phone number. This is required if email is not present.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
