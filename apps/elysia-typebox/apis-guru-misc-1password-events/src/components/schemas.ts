import { t } from 'elysia'

export const ActionSchema = t.Unknown()

export const ClientSchema = t.Object(
  {
    app_name: t.Optional(t.String({ example: '1Password Extension' })),
    app_version: t.Optional(t.String({ example: '20127' })),
    ip_address: t.Optional(t.String({ example: '13.227.95.22' })),
    os_name: t.Optional(t.String({ example: 'MacOSX' })),
    os_version: t.Optional(t.String({ example: '10.15.6' })),
    platform_name: t.Optional(t.String({ example: 'Chrome' })),
    platform_version: t.Optional(
      t.String({
        description:
          "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
      }),
    ),
  },
  { description: 'Metadata gathered about the client' },
)

export const CursorSchema = t.Object(
  {
    cursor: t.Optional(
      t.String({
        example: 'aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK',
        description:
          'Cursor to fetch more data if available or continue the polling process if required',
      }),
    ),
  },
  { description: 'Cursor' },
)

export const CursorCollectionSchema = t.Intersect(
  [
    CursorSchema,
    t.Object({
      has_more: t.Optional(
        t.Boolean({
          description:
            'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
        }),
      ),
    }),
  ],
  { description: 'Common cursor properties for collection responses' },
)

export const DateTimeRFC3339Schema = t.Date({ example: '2020-06-11T16:32:50-03:00' })

export const DetailsSchema = t.Object(
  {
    value: t.Optional(
      t.String({
        example: 'Europe',
        description:
          'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
      }),
    ),
  },
  { description: 'Additional information about the sign-in attempt' },
)

export const ErrorSchema = t.Object({
  Error: t.Optional(
    t.Object({ Message: t.Optional(t.String({ description: 'The error message.' })) }),
  ),
})

export const IntrospectionSchema = t.Object({
  Features: t.Optional(t.Array(t.String(), { example: ['itemusages', 'signinattempts'] })),
  IssuedAt: t.Optional(DateTimeRFC3339Schema),
  UUID: t.Optional(t.String()),
})

export const UUIDSchema = t.String({ example: '56YE2TYN2VFYRLNSHKPW5NVT5E' })

export const UserSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email' })),
    name: t.Optional(t.String({ example: "Jack O'Neill", description: 'Full name' })),
    uuid: t.Optional(UUIDSchema),
  },
  { description: 'User object' },
)

export const ItemUsageSchema = t.Object(
  {
    action: t.Optional(ActionSchema),
    client: t.Optional(ClientSchema),
    item_uuid: t.Optional(UUIDSchema),
    timestamp: t.Optional(DateTimeRFC3339Schema),
    used_version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user: t.Optional(UserSchema),
    uuid: t.Optional(UUIDSchema),
    vault_uuid: t.Optional(UUIDSchema),
  },
  { description: 'A single item usage object' },
)

export const ItemUsageItemsSchema = t.Intersect(
  [t.Object({ items: t.Optional(t.Array(ItemUsageSchema)) }), CursorCollectionSchema],
  { description: 'An object wrapping cursor properties and a list of items usages' },
)

export const ResetCursorSchema = t.Object(
  {
    end_time: t.Optional(DateTimeRFC3339Schema),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 1000 })),
    start_time: t.Optional(DateTimeRFC3339Schema),
  },
  { description: 'Reset cursor' },
)

export const SignInAttemptSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(
        [
          'success',
          'credentials_failed',
          'mfa_failed',
          'modern_version_failed',
          'firewall_failed',
          'firewall_reported_success',
        ],
        { example: 'firewall_failed', default: undefined },
      ),
    ),
    client: t.Optional(ClientSchema),
    country: t.Optional(t.String({ example: 'France', description: 'Country ISO Code' })),
    details: t.Optional(DetailsSchema),
    session_uuid: t.Optional(UUIDSchema),
    target_user: t.Optional(UserSchema),
    timestamp: t.Optional(DateTimeRFC3339Schema),
    type: t.Optional(
      t.UnionEnum(
        [
          'credentials_ok',
          'mfa_ok',
          'password_secret_bad',
          'mfa_missing',
          'totp_disabled',
          'totp_bad',
          'totp_timeout',
          'u2f_disabled',
          'u2f_bad',
          'u2f_timout',
          'duo_disabled',
          'duo_bad',
          'duo_timeout',
          'duo_native_bad',
          'platform_secret_disabled',
          'platform_secret_bad',
          'platform_secret_proxy',
          'code_disabled',
          'code_bad',
          'code_timeout',
          'ip_blocked',
          'continent_blocked',
          'country_blocked',
          'anonymous_blocked',
          'all_blocked',
          'modern_version_missing',
          'modern_version_old',
        ],
        { example: 'continent_blocked', default: undefined },
      ),
    ),
    uuid: t.Optional(UUIDSchema),
  },
  { description: 'A single sign-in attempt object' },
)

export const SignInAttemptItemsSchema = t.Intersect(
  [t.Object({ items: t.Optional(t.Array(SignInAttemptSchema)) }), CursorCollectionSchema],
  { description: 'An object wrapping cursor properties and a list of sign-in attempts' },
)
