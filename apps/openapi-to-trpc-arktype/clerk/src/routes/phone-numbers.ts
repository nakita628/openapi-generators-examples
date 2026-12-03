import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, PhoneNumberSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  postPhoneNumbers: t.procedure
    .input(
      type({
        user_id: type('string').describe('The ID representing the user'),
        phone_number: type('string').describe(
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
        ),
        'verified?': type('boolean | null').describe(
          'When created, the phone number will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
        ),
        'reserved_for_second_factor?': type('boolean | null').describe(
          'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        ),
      }),
    )
    .output(PhoneNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(type({ phone_number_id: 'string' }))
    .output(PhoneNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(type({ phone_number_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersPhoneNumberId: t.procedure
    .input(
      type({
        phone_number_id: 'string',
        'verified?': type('boolean | null').describe(
          'The phone number will be marked as verified.',
        ),
        'primary?': type('boolean | null').describe(
          'Set this phone number as the primary phone number for the user.',
        ),
        'reserved_for_second_factor?': type('boolean | null').describe(
          'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        ),
      }),
    )
    .output(PhoneNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdPrepareVerification: t.procedure
    .input(type({ phone_number_id: 'string' }))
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
  postPhoneNumbersPhoneNumberIdAttemptVerification: t.procedure
    .input(
      type({
        phone_number_id: 'string',
        verification_id: type('string').describe(
          'The ID of the verification to check, such as one returned by prepare_verification',
        ),
        code: type('string').describe('The verification code that was sent to the phone number'),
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
