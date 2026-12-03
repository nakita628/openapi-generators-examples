import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, EmailAddressSchema } from '../components'

const t = initTRPC.create()

export const emailAddressesRouter = t.router({
  postEmailAddresses: t.procedure
    .input(
      type({
        user_id: type('string').describe('The ID representing the user'),
        email_address: type('string').describe(
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        ),
        'verified?': type('boolean | null').describe(
          'When created, the email address will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
        ),
        'notify_primary_email_address_changed?': type('boolean | null').describe(
          "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        ),
      }),
    )
    .output(EmailAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(type({ email_address_id: 'string' }))
    .output(EmailAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(type({ email_address_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailAddressesEmailAddressId: t.procedure
    .input(
      type({
        email_address_id: 'string',
        'verified?': type('boolean | null').describe(
          'The email address will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Set this email address as the primary email address for the user.',
        ),
        'notify_primary_email_address_changed?': type('boolean | null').describe(
          "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
        ),
      }),
    )
    .output(EmailAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdPrepareVerification: t.procedure
    .input(type({ email_address_id: 'string' }))
    .output(
      type({
        'object?': type('string').describe('The type of the verification object.'),
        'id?': type('string').describe(
          'The ID of the verification. Pass this to attempt_verification.',
        ),
        'status?': type('string').describe(
          'The status of the verification (unverified, verified, expired, or failed).',
        ),
        'strategy?': type('string').describe(
          'The verification strategy (email_code or phone_code).',
        ),
        'attempts?': type('number.integer | null').describe(
          'The number of attempts made against this verification.',
        ),
        'expire_at?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Unix timestamp (milliseconds) at which the code expires.'),
        'channel?': type('string | null').describe(
          'The channel the code was sent over (phone numbers only).',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailAddressesEmailAddressIdAttemptVerification: t.procedure
    .input(
      type({
        email_address_id: 'string',
        verification_id: type('string').describe(
          'The ID of the verification to check, such as one returned by prepare_verification',
        ),
        code: type('string').describe('The verification code that was sent to the email address'),
        'honor_lockout?': type('boolean').describe(
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        ),
      }),
    )
    .output(
      type({
        'object?': type('string').describe('The type of the verification object.'),
        'id?': type('string').describe(
          'The ID of the verification. Pass this to attempt_verification.',
        ),
        'status?': type('string').describe(
          'The status of the verification (unverified, verified, expired, or failed).',
        ),
        'strategy?': type('string').describe(
          'The verification strategy (email_code or phone_code).',
        ),
        'attempts?': type('number.integer | null').describe(
          'The number of attempts made against this verification.',
        ),
        'expire_at?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Unix timestamp (milliseconds) at which the code expires.'),
        'channel?': type('string | null').describe(
          'The channel the code was sent over (phone numbers only).',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
