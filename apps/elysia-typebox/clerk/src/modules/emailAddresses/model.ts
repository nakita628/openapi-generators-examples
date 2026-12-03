import { t, type UnwrapSchema } from 'elysia'

export const EmailAddressesModel = {
  CreateEmailAddressBody: t.Object({
    user_id: t.String({ description: 'The ID representing the user' }),
    email_address: t.String({
      description:
        'The new email address. Must adhere to the RFC 5322 specification for email address format.',
    }),
    verified: t.Optional(
      t.Union([
        t.Boolean({ description: 'When created, the email address will be marked as verified.' }),
        t.Null(),
      ]),
    ),
    primary: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
        }),
        t.Null(),
      ]),
    ),
    notify_primary_email_address_changed: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          default: false,
        }),
        t.Null(),
      ]),
    ),
  }),
  GetEmailAddressParams: t.Object({ email_address_id: t.String() }),
  DeleteEmailAddressParams: t.Object({ email_address_id: t.String() }),
  UpdateEmailAddressParams: t.Object({ email_address_id: t.String() }),
  UpdateEmailAddressBody: t.Object({
    verified: t.Optional(
      t.Union([
        t.Boolean({ description: 'The email address will be marked as verified.' }),
        t.Null(),
      ]),
    ),
    primary: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Set this email address as the primary email address for the user.',
        }),
        t.Null(),
      ]),
    ),
    notify_primary_email_address_changed: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          default: false,
        }),
        t.Null(),
      ]),
    ),
  }),
  PrepareEmailAddressVerificationParams: t.Object({ email_address_id: t.String() }),
  PrepareEmailAddressVerificationResponse200: t.Object(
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
  AttemptEmailAddressVerificationParams: t.Object({ email_address_id: t.String() }),
  AttemptEmailAddressVerificationBody: t.Object(
    {
      verification_id: t.String({
        description:
          'The ID of the verification to check, such as one returned by prepare_verification',
      }),
      code: t.String({ description: 'The verification code that was sent to the email address' }),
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
  AttemptEmailAddressVerificationResponse200: t.Object(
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

export type EmailAddressesModel = {
  [k in keyof typeof EmailAddressesModel]: UnwrapSchema<(typeof EmailAddressesModel)[k]>
}
