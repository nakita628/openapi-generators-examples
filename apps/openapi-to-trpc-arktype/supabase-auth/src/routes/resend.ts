import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const resendRouter = t.router({
  postResend: t.procedure
    .input(
      type({
        'email?': type('string.email').describe(
          'Applicable only if `type` is with regards to an email address.\n',
        ),
        'phone?': type('string').describe(
          'Applicable only if `type` is with regards to an phone number.\n',
        ),
        'type?': "'signup' | 'email_change' | 'sms' | 'phone_change'",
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
