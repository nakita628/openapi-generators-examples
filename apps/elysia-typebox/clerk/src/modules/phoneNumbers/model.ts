import { t, type UnwrapSchema } from 'elysia'

export const PhoneNumbersModel = {
  CreatePhoneNumberBody: t.Object({
    user_id: t.String({ description: 'The ID representing the user' }),
    phone_number: t.String({
      description:
        'The new phone number. Must adhere to the E.164 standard for phone number format.',
    }),
    verified: t.Optional(
      t.Union([
        t.Boolean({ description: 'When created, the phone number will be marked as verified.' }),
        t.Null(),
      ]),
    ),
    primary: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
        }),
        t.Null(),
      ]),
    ),
    reserved_for_second_factor: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        }),
        t.Null(),
      ]),
    ),
  }),
  GetPhoneNumberParams: t.Object({ phone_number_id: t.String() }),
  DeletePhoneNumberParams: t.Object({ phone_number_id: t.String() }),
  UpdatePhoneNumberParams: t.Object({ phone_number_id: t.String() }),
  UpdatePhoneNumberBody: t.Object({
    verified: t.Optional(
      t.Union([
        t.Boolean({ description: 'The phone number will be marked as verified.' }),
        t.Null(),
      ]),
    ),
    primary: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Set this phone number as the primary phone number for the user.',
        }),
        t.Null(),
      ]),
    ),
    reserved_for_second_factor: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
        }),
        t.Null(),
      ]),
    ),
  }),
  PreparePhoneNumberVerificationParams: t.Object({ phone_number_id: t.String() }),
  PreparePhoneNumberVerificationResponse200: t.Object(
    {
      object: t.Optional(t.String({ description: 'The type of the verification object.' })),
      id: t.Optional(
        t.String({ description: 'The ID of the verification. Pass this to attempt_verification.' }),
      ),
      status: t.Optional(
        t.String({
          description: 'The status of the verification (unverified, verified, expired, or failed).',
        }),
      ),
      strategy: t.Optional(
        t.String({ description: 'The verification strategy (email_code or phone_code).' }),
      ),
      attempts: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of attempts made against this verification.',
          }),
          t.Null(),
        ]),
      ),
      expire_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Unix timestamp (milliseconds) at which the code expires.',
          }),
          t.Null(),
        ]),
      ),
      channel: t.Optional(
        t.Union([
          t.String({ description: 'The channel the code was sent over (phone numbers only).' }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  AttemptPhoneNumberVerificationParams: t.Object({ phone_number_id: t.String() }),
  AttemptPhoneNumberVerificationBody: t.Object(
    {
      verification_id: t.String({
        description:
          'The ID of the verification to check, such as one returned by prepare_verification',
      }),
      code: t.String({ description: 'The verification code that was sent to the phone number' }),
      honor_lockout: t.Optional(
        t.Boolean({
          description:
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  AttemptPhoneNumberVerificationResponse200: t.Object(
    {
      object: t.Optional(t.String({ description: 'The type of the verification object.' })),
      id: t.Optional(
        t.String({ description: 'The ID of the verification. Pass this to attempt_verification.' }),
      ),
      status: t.Optional(
        t.String({
          description: 'The status of the verification (unverified, verified, expired, or failed).',
        }),
      ),
      strategy: t.Optional(
        t.String({ description: 'The verification strategy (email_code or phone_code).' }),
      ),
      attempts: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of attempts made against this verification.',
          }),
          t.Null(),
        ]),
      ),
      expire_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Unix timestamp (milliseconds) at which the code expires.',
          }),
          t.Null(),
        ]),
      ),
      channel: t.Optional(
        t.Union([
          t.String({ description: 'The channel the code was sent over (phone numbers only).' }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type PhoneNumbersModel = {
  [k in keyof typeof PhoneNumbersModel]: UnwrapSchema<(typeof PhoneNumbersModel)[k]>
}
