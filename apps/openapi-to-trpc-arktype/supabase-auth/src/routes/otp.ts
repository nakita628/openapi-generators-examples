import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const otpRouter = t.router({
  postOtp: t.procedure
    .input(
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'channel?': "'sms' | 'whatsapp'",
        'create_user?': 'boolean',
        'data?': type({}),
        'code_challenge_method?': "'s256' | 'plain'",
        'code_challenge?': 'string',
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(
      type({
        'message_id?': type('string').describe(
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
